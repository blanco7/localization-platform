const express = require('express');
const router = express.Router();
const { Region, Prefecture, Commune, Canton } = require('../models');
// GET /api/geographic/regions - Get all regions
router.get('/regions', async (req, res) => {
  try {
    const regions = await Region.findAll({
      order: [['name', 'ASC']]
    });
    res.json(regions);
  } catch (error) {
    console.error('Error fetching regions:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// GET /api/geographic/prefectures - Get prefectures by region
router.get('/prefectures', async (req, res) => {
  try {
    const { regionId } = req.query;
    const whereClause = regionId ? { regionId } : {};
    
    const prefectures = await Prefecture.findAll({
      where: whereClause,
      include: regionId ? [] : [{ model: Region, attributes: ['id', 'name'] }],
      order: [['name', 'ASC']]
    });
    res.json(prefectures);
  } catch (error) {
    console.error('Error fetching prefectures:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// GET /api/geographic/communes - Get communes by prefecture
router.get('/communes', async (req, res) => {
  try {
    const { prefectureId } = req.query;
    const whereClause = prefectureId ? { prefectureId } : {};
    
    const communes = await Commune.findAll({
      where: whereClause,
      include: prefectureId ? [] : [
        { 
          model: Prefecture, 
          attributes: ['id', 'name'],
          include: [{ model: Region, attributes: ['id', 'name'] }]
        }
      ],
      order: [['name', 'ASC']]
    });
    res.json(communes);
  } catch (error) {
    console.error('Error fetching communes:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// GET /api/geographic/cantons - Get cantons by commune
router.get('/cantons', async (req, res) => {
  try {
    const { communeId } = req.query;
    const whereClause = communeId ? { communeId } : {};
    
    const cantons = await Canton.findAll({
      where: whereClause,
      include: communeId ? [] : [
        { 
          model: Commune, 
          attributes: ['id', 'name'],
          include: [
            { 
              model: Prefecture, 
              attributes: ['id', 'name'],
              include: [{ model: Region, attributes: ['id', 'name'] }]
            }
          ]
        }
      ],
      order: [['name', 'ASC']]
    });
    res.json(cantons);
  } catch (error) {
    console.error('Error fetching cantons:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router; 