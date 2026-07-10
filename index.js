const express = require('express');
const cors = require('cors');
const { ndown, instagram } = require('shaon-videos-downloader');

const app = express();
app.use(cors());
app.use(express.json());

// বেস রুট (চেক করার জন্য যে API সচল আছে কি না)
app.get('/', (req, res) => {
    res.send("Welcome! My GitHub NPM API is Live 🚀");
});

// মেইন API এন্ডপয়েন্ট
app.post('/api/download', async (req, res) => {
    const { url } = req.body;
    if (!url) return res.status(400).json({ success: false, message: "URL is required" });

    try {
        let result = url.includes('instagram.com') ? await instagram(url) : await ndown(url);
        res.json({ success: true, data: result });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Vercel বা লোকাল হোস্টিং এর জন্য পোর্ট সেটআপ
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

module.exports = app; // Vercel-এর জন্য এটি প্রয়োজন

