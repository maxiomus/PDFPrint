Ext.define('CM.view.main.StyleListModel', {
    extend: 'Ext.app.ViewModel',

    alias: 'viewmodel.main-stylelist',

    data: {
        //name: 'CM'
        //invoiceno: null
    },

    stores: {

        soldinvoiceitems: {
            model: 'invoice.UPC',

            storeId: 'invoiceitems',
            autoLoad: true,

            //session: true,
            remoteFilter: true,
            remoteSort: true,
            pageSize: 0,
            /*
            filters: [{
                property: 'invoiceno',
                value: '{invoiceno}',
                operator: 'eq'
            }],
            */
            
            proxy: {
                type: 'rest',
                url: '/WebApp/api/InvoiceItems/SoldInvoice/',  
                
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                    //totalProperty: 'total',
                    //successProperty: 'success'
                }
            },
            
            listeners: {
                beforeload: {
                    fn: 'onStoreBeforeLoad',
                    scope: this.controller
                }
            }
        }
    }

});
