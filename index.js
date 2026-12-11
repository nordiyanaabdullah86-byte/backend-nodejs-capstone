const express = require('express');
const natural = require('natural');

const router = express.Router();

// Example sentiment analyzer setup using the natural npm package
const Analyzer = natural.SentimentAnalyzer;
const stemmer = natural.PorterStemmer;
const analyzer = new Analyzer('English', stemmer, 'afinn');

router.post('/analyze-review', (req, res) => {
  const { review } = req.body;
  if (!review || typeof review !== 'string') {
    return res.status(400).json({ error: 'Review text is required' });
  }

  const tokenizer = new natural.WordTokenizer();
  const tokens = tokenizer.tokenize(review);
  const score = analyzer.getSentiment(tokens);

  return res.status(200).json({
    sentimentScore: score,
    sentiment: score > 0 ? 'positive' : score < 0 ? 'negative' : 'neutral',
  });
});

module.exports = router;
