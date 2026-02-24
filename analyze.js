const { GoogleGenAI } = require('@google/genai');

module.exports = async function (req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const { image, categoryLabel, criteria } = req.body;

        if (!image || !categoryLabel || !Array.isArray(criteria)) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            return res.status(500).json({ error: 'Gemini API key not configured on server (Missing GEMINI_API_KEY)' });
        }

        // Isolate the base64 part (remove "data:image/jpeg;base64," prefix)
        const base64Data = image.split(',')[1] || image;
        const mimeType = image.split(';')[0].split(':')[1] || 'image/jpeg';

        const criteriaList = criteria.map(c => `- [${c.id}] ${c.title}`).join('\n');

        const systemInstruction = `You are an expert design reviewer. You are analyzing an uploaded design image for the category: ${categoryLabel}.
You will be provided with a list of checklist criteria. Your job is to visually analyze the image and determine whether each criteria is likely MET (true) or completely UNMET/FAILED (false). 

If a criterion relies on interaction, context, or code (e.g. "Touch targets are 44x44px", "Error states offer recovery paths") and you CANNOT verify it entirely just from looking at the single static image frame provided, you should intelligently guess based on industry standard practices of the visual provided, or mark it true if it looks generally well-designed and polished.

Return ONLY a valid JSON object where the keys are the exact criteria IDs provided, and the values are boolean true or false. Do not return markdown formatting, just the raw JSON.
Example output:
{"c_0": true, "c_1": false}`;

        const userPrompt = `Here are the criteria to check against the provided design image:\n${criteriaList}`;

        // Initialize the new Gemini SDK client
        const ai = new GoogleGenAI({ apiKey: apiKey });

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: [
                {
                    role: 'user',
                    parts: [
                        { text: userPrompt },
                        {
                            inlineData: {
                                data: base64Data,
                                mimeType: mimeType
                            }
                        }
                    ]
                }
            ],
            config: {
                systemInstruction: systemInstruction,
                responseMimeType: 'application/json',
            }
        });

        if (!response.text) {
            throw new Error("Failed to get response from Gemini");
        }

        // Optionally clean up markdown just in case the API wrapped the json output
        let resultText = response.text;
        if (resultText.startsWith('```json')) {
            resultText = resultText.replace(/```json/g, '').replace(/```/g, '').trim();
        }

        const aiResult = JSON.parse(resultText);
        return res.status(200).json(aiResult);

    } catch (error) {
        console.error('Error in AI analysis:', error);
        return res.status(500).json({ error: error.message || 'Internal server error' });
    }
};
