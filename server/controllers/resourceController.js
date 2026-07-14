const Resource = require('../models/Resource');

const getResources = async (req, res) => {
  try {
    const resources = await Resource.find({ createdBy: req.user._id });
    res.json(resources);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addResource = async (req, res) => {
  try {
    const { resourceName, provider, cpu, memory, storage, monthlyCost, status } = req.body;
    
    const resource = await Resource.create({
      resourceName,
      provider,
      cpu,
      memory,
      storage,
      monthlyCost,
      status: status || 'ACTIVE',
      createdBy: req.user._id
    });
    
    res.status(201).json(resource);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateResource = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);
    
    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }
    
    if (resource.createdBy.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }
    
    const updatedResource = await Resource.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedResource);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteResource = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);
    
    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }
    
    if (resource.createdBy.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }
    
    await resource.deleteOne();
    res.json({ message: 'Resource removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getResources, addResource, updateResource, deleteResource };
