const Resource = require('../models/Resource');

const getRecommendations = async (req, res) => {
  try {
    const resources = await Resource.find({ createdBy: req.user._id });
    
    const recommendations = resources.map(resource => {
      let status = 'OPTIMIZED';
      let recommendation = 'No action needed';

      if (resource.cpu < 20 && resource.memory < 30) {
        status = 'UNDERUTILIZED';
        recommendation = 'Downgrade instance';
      } else if (resource.cpu > 85 || resource.memory > 85) {
        status = 'OVERUTILIZED';
        recommendation = 'Upgrade instance';
      } else if (resource.status === 'IDLE' && resource.cpu === 0) {
        status = 'IDLE';
        recommendation = 'Terminate instance';
      }

      return {
        resourceId: resource._id,
        resourceName: resource.resourceName,
        currentCost: resource.monthlyCost,
        status,
        recommendation
      };
    });

    res.json(recommendations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getRecommendations };
