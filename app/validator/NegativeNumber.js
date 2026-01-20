// In a separate file like 'app/validator/NegativeNumber.js' or within your app's initialization
Ext.define('CM.validator.NegativeNumber', {
    extend: 'Ext.data.validator.Validator', // Extend the base Validator class
    alias: 'data.validator.negativeNumber', // This is the key for reuse: 'negativeNumber'

    type: 'negativeNumber', // The name of your custom validator type
    message: 'Must be a negative number.', // Default message

    // The validate method contains your reusable logic
    validate: function(value) {
        // Check if the value is a number and is strictly less than 0
        return typeof value === 'number' && value < 1;
    }
});