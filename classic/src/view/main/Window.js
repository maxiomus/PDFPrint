
Ext.define('CM.view.main.Window', {
    extend: 'Ext.window.Window',

    requires: [
        'CM.view.main.WindowController',
        'CM.view.main.WindowModel',
        'CM.view.main.Form'
    ],

    xtype: 'mainwindow',

    //controller: 'mainwindow',
    viewModel: {
        type: 'mainwindow'
    },

    title: 'Create Credit Memo',    

    width: 400,
    layout: 'fit',            
    maximized: true,
    //maximizable: true,
    //closable: false,        

    // Creates a child session that will spawn from the current session
    // of this view.
    session: true,    

    initComponent: function() {
        var me = this;

        /*
        me.dockedItems = {
            xtype: 'toolbar',
            dock: 'top',
            items: [{
                xtype: 'textfield',
                name: 'upc-search',
                itemId: 'upc-search',
                width: '40%',
                //labelWidth: 50,

                defaultFocus: 'upc-search',

                emptyText: 'Scan UPC #',            
    
                triggers: {
                    search: {
                        weight: 1,
                        cls: Ext.baseCSSPrefix + 'form-search-trigger',
                        tooltip: 'UPC',
                        handler: function(c){
                            c.fireEvent('triggersearch', this);                            
                        }
                    },
                    clear: {
                        weight: 0,
                        cls: Ext.baseCSSPrefix + 'form-clear-trigger',
                        tooltip: 'Clear',
                        hidden: true,
                        handler: function(c){
                            c.fireEvent('triggerclear', this);
                        }
                    }
                },
    
                listeners: {
                    specialkey: 'handleSpecialKey',
                    triggersearch: 'onTriggerSearch',
                    triggerclear: 'onTriggerClear',
                    destroy: {
                        fn: 'onDestroy',
                        scope: 'controller'
                    },
                    afterrender: function(c) {
                        c.focus(false, 10);
                    },
                    blur: function(c, e){
                        c.focus(false, 10);
                    }
                }
            }]
        };
        */
        Ext.applyIf(me, {
            items: [{
                xtype: 'mainform'
            }]
        });

        me.callParent(arguments);
    }    
});
