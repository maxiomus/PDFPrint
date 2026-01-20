// Currency Component
Ext.define('Ext.ux.form.field.CurrencyField', {
    extend: 'Ext.form.field.Text',
    
    alias: ['widget.currencyfield'],

    currency: '$', //change to the symbol you would like to display.
    signEnd: false, // True if the currency sign should be at the end of the string
    signSpacer: '', // True to add a space between the currency and value    

    listeners: {
        render: function(cmp) {
            /*
            if(cmp.getValue() < 0) {
                cmp.setFieldStyle("background-color : #ff0000");
            }
            */
                        
            setTimeout(function() {
                cmp.showCurrency(cmp);    
            }, 10);
            
            
        },
        blur: function(cmp) {
            cmp.showCurrency(cmp);
        },
        focus: function(cmp) {
            cmp.setRawValue(cmp.valueToRaw(cmp.getValue()));
        },
        change: function(cmp, nv, ov){
            cmp.showCurrency(cmp);
        }
    },

    showCurrency: function(cmp) {                                 
        cmp.setRawValue(Ext.util.Format.currency(cmp.valueToRaw(cmp.getValue()), cmp.currency, 2, cmp.signEnd, cmp.signSpacer));
    },

    valueToRaw: function(value) {
        var cValue = !Ext.isEmpty(value) ? value.toString() : '0';
        return  cValue.replace(/[^0-9\-.]/g, '');
    },

    rawToValue: function(value) {        
        return Ext.util.Format.round(this.valueToRaw(value), 2);
    }
});