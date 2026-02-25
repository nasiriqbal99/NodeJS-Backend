const router = express.Router();
const usersControllers = require('../controllers/sale.controller');

// Create sale
router.post('/', usersControllers.createSale);

// Get all sales
router.get('/', usersControllers.getSales);

// Get sale by ID
router.get('/:id', usersControllers.getSaleById);

// Update sale
router.put('/:id', usersControllers.updateSale);

// Delete sale
router.delete('/:id', usersControllers.deleteSale);

module.exports = router;