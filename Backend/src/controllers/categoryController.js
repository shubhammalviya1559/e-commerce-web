const Category = require('../models/Category'); 

const createCategory = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ message: 'Category name is required' });
    }

    const categoryExists = await Category.findOne({ name });

    if (categoryExists) {
      return res.status(400).json({ message: 'Category already exists' });
    }

    const category = new Category({
      name,
    });

    const createdCategory = await category.save();
    res.status(201).json(createdCategory);
  } catch (error) {
    console.error(`Error creating category: ${error.message}`);
    res.status(500).json({ message: 'Server Error' });
  }
};


const getCategories = async (req, res) => {
  try {
    const categories = await Category.find({});
    res.json(categories);
  } catch (error) {
    console.error(`Error fetching categories: ${error.message}`);
    res.status(500).json({ message: 'Server Error' });
  }
};


const updateCategory = async (req, res) => {
  
  res.status(501).json({ message: 'Not Implemented' });
};


const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (category) {
      await category.deleteOne();
      res.json({ message: 'Category removed' });
    } else {
      res.status(404).json({ message: 'Category not found' });
    }
  } catch (error) {
    console.error(`Error deleting category: ${error.message}`);
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  createCategory,
  getCategories,
  updateCategory,
  deleteCategory,
};