
Ext.define('CM.view.main.Form',{
    extend: 'Ext.panel.Panel',

    xtype: 'mainform',

    requires: [
        'CM.view.main.FormController',
        'CM.view.main.FormModel',
        'Ext.grid.feature.Grouping',
        'Ext.grid.feature.Summary',
        'Ext.grid.plugin.RowExpander',
        'Ext.overrides.grid.plugin.RowExpander',
        'Ext.ux.layout.ResponsiveColumn'
    ],

    controller: 'mainform',
    viewModel: {
        type: 'mainform'
    },

    layout: {
        type: 'border'
    },

    //title: 'Credit Memo',

    session: true,
    trackResetOnLoad: true,
    scrollable: true,

    bodyPadding: 0,

    style: {
        borderTop: '1px solid #cfcfcf'
    },

    listeners: {
        itemedit: {
            fn: 'onEditItemClick',
            scope: this.controller
        },
        itemremove: {
            fn: 'onRemoveGridSelectedItem',
            scope: this.controller
        },        
        itemreload: {
            fn: 'onRefreshGridItems',
            scope: this.controller
        }
    },

    buttons: [{
        text: 'Save',
        
        bind: {
            disabled: '{!isOpen}'
        },

        handler: 'onSaveClick'        
    },
    {
        text: 'Close',
        handler: 'onCloseClick'           
    }],
    
    initComponent: function() {
        var me = this,
            vm = me.getViewModel();

        vm.set('isAdmin', CM.LoggedInUser.get('user_type') == 'A');        

        var addressTpl = new Ext.XTemplate(
            '<div class="item-boxer">',
                '<div class="box-row" style="height:25px;">',                                    
                    '<div class="box ab" style="padding-left:8px;">{[values.name]}</div>',                                    
                '</div>',
                '<div class="box-row" style="height:25px;">',                                    
                    '<div class="box ab" style="padding-left:8px;">{[values.addr1.length != 0 ? values.addr1 : "<br />"]}</div>',                                    
                '</div>',
                '<div class="box-row" style="height:25px;">',                                    
                    '<div class="box ab" style="padding-left:8px;">',
                        '{[values.addr2.length != 0 ? values.addr2 : "<br />"]}',
                    '</div>',                                    
                '</div>',
                '<div class="box-row">',
                    '<div class="box ab">',
                        '<div class="item-boxer" style="height:25px;">',
                            '<div class="box rb" style="width:210px;padding-left:8px;">{[values.city.length != 0 ? values.city : "<br />"]}</div>',
                            '<div class="box rb" style="width:50px;padding-left:8px;">{state}</div>',
                            '<div class="box nb" style="width:80px;padding-left:8px;">{zip}</div>',                                    
                        '</div>',
                    '</div>', 
                '</div>',                               
                '<div class="box-row" style="height:25px;">',                                    
                    '<div class="box ab" style="padding-left:8px;">',
                        '{[values.country.length != 0 ? values.country : "<br />"]}',
                    '</div>',                                    
                '</div>',
                '<div class="box-row">',
                    '<div class="box ab">',
                        '<div class="item-boxer" style="height:25px;">',
                            '<div class="box rb" style="width:50%;padding-left:8px;">Tel: {[values.phone1.length != 0 ? values.phone1 : "<br />"]}</div>',
                            '<div class="box nb" style="width:50%;padding-left:8px;">Fax: {fax1}</div>',                                                                
                        '</div>',
                    '</div>',
                '</div>', 
            '</div>',
            {
                // XTemplate configuration:
                //disableFormats: true,
                // member functions:
                isValueEmpty: function(value){
                   return value.length == 0;
                }
            }                                                                               
        );

        var btnNew = {
            text: 'New',
            iconCls: 'x-fa fa-plus-circle',
            //glyph:'xf0c7@FontAwesome',
            tooltip: 'Add Item',
            //reference: 'add',
            //ui: 'default',
            handler: 'onAddItemClick',
            scope: this.controller
        },

        btnCopy = {
            text: 'Copy',
            iconCls: 'x-fa fa-copy',
            tooltip: 'Copy Item',
            //reference: 'copy',
            bind: {
                disabled: '{!selection}'
            },
            handler: 'onCopyItemClick',
            scope: this.controller
        },

        btnEdit = {
            text: 'Edit',
            iconCls: 'x-fa fa-edit',
            tooltip: 'Edit Item',
            //reference: 'edit',
            bind: {
                disabled: '{!selection}'
            },
            //handler: 'onEditItemClick',
            //scope: this.controller
            handler: function(b, e) {
                me.fireEvent('itemedit', b, me);
            }
        },

        btnDelete = {
            text: 'Delete',
            iconCls: 'x-fa fa-minus-circle',
            tooltip: 'Delete Item',
            //reference: 'remove',
            bind: {
                disabled: '{!selection}'
            },
            //handler: 'onDeleteItemClick',
            //scope: this.controller
            handler: function(b, e) {
                me.fireEvent('itemremove', b, me);
            }
        };

        var btnsConfig = [btnNew, btnCopy, btnEdit, btnDelete];

        me.dockedItems = {
            xtype: 'toolbar',
            dock: 'top',
            //reference: 'topbar',
            defaults: {
                //ui: 'default'
            },
            items: [{
                xtype: 'textfield',
                name: 'upc-search',
                itemId: 'upc-search',
                width: '40%',
                //labelWidth: 50,

                ///defaultFocus: 'upc-search',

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
                    afterrender: function(c) {
                        ///c.focus(false, 10);
                    },
                    blur: function(c, e){
                        ///c.focus(false, 10);
                    }
                }
            },{
                xtype: 'buttongroup',
                reference: 'groupCrud',
                margin: -5,
                style: {
                    border: '0px'                    
                },
                
                items: btnsConfig
            }, '->', {
                iconCls: 'x-fa fa-list',
                text: 'List',
                ui: 'default',
                tooltip: 'List of Styles from Sold Invoice',
                handler: 'onOpenInvoiceListClick'
            }]
        },        

        Ext.applyIf(me, {
            items: [{
                xtype: "form",
                
                reference: "cmheader",
                //iconCls: "x-fa fa-calculator",
                
                layout: {
                    type: 'responsivecolumn',
                    states: {                        
                        //small: 800,
                        //medium: 1200,
                        //large: 0                            
                    }
                },

                region: 'north',

                split: {
                    size: 5
                }, 

                flex: 2,

                bodyPadding: 10,
                collapsible: false,  
                scrollable: true,
                defaultType: 'container',

                defaults: {
                    //margin: "5 0 0 0"
                },

                fieldDefaults: {
                    labelAlign: "left",
                    margin: 0
                },

                items: [{
                    responsiveCls: 'small-100',
                    //width: '30%',
                    layout: {
                        type: 'table',
                        columns: 3,
                        tableAttrs: {
                            style: {
                                margin: '0 0 0 0',
                                padding: 0
                            }
                        }
                    },
                    margin: '0 20 0 0',

                    defaultType: 'textfield',

                    defaults: {
                        width: 220,
                        constrain: true,
                        margin: '0 10 3 0',
                        labelWidth: 90,
                        editable: true
                        //minHeight: 720,
                        //padding: '10 10 0 10'
                    },

                    items: [{
                        xtype: 'textfield',
                        name: 'cmno',
                        fieldCls: 'required',
                        fieldLabel: 'CM #',
                        readOnly: false,
                        selectOnFocus: false,
                        //flex: 1,
                        bind: {
                            value: '{theCM.cmno}'
                        },
                        allowBlank: false
                    },{
                        xtype: 'textfield',
                        name: 'sold_invoiceno',
                        fieldCls: 'required',
                        fieldLabel: 'Sold Inv. #',
                        readOnly: false,
                        selectOnFocus: false,
                        //flex: 1,
                        bind: {
                            value: '{theCM.sold_invoiceno}'
                        },
                        allowBlank: false
                    },{
                        xtype: 'textfield',
                        name: 'customerpono',
                        fieldLabel: 'Cust. P.O #',
                        selectOnFocus: false,
                        width: 240,
                        //flex: 1,
                        bind: {
                            value: '{theCM.customerpono}'
                        }
                    },{
                        xtype: 'datefield',
                        name: 'invoiceDate',                        
                        format: 'Y-m-d',
                        fieldLabel: 'C.M Date',
                        //editable: false,
                        bind: {
                            value: '{theCM.invoiceDate}'
                        }
                        //renderer: Ext.util.Format.dateRenderer('F j, Y, h:i:s a')
                    },{
                        xtype: 'textfield',
                        name: 'orderNO',                        
                        fieldLabel: 'S.O #',                        
                        selectOnFocus: false,
                        //flex: 1,
                        bind: {
                            value: '{theCM.orderNO}'
                        }
                    },{
                        xtype: 'combo',
                        name: 'division',                        
                        fieldLabel: 'Division',
                        fieldCls: 'required',
                        width: 240,
                        displayField: 'label',
                        valueField: 'value',
                        //matchFieldWidth: false,
                        //editable: false,
                        selectOnFocus: false,
                        forceSelection: false,
                        editable: false,
                        //msgTarget: 'side',
                        pageSize: 0,
                        lastQuery: '',
                        minChars: 1,
                        queryMode: 'local',
                        //queryParam: 'filter',
                        //triggerAction: 'all',
                        //store: ['00', 'OS', 'SA'],                                                                     
                        bind: {                     
                            store: '{divisions}',                                   
                            value: '{theCM.division}'
                        },     
                        /*                                              
                        plugins: [{
                            ptype: "cleartrigger"
                        }],
                        */
                        listeners: {                            
                            select: {
                                //fn: 'onCustomerSelected',
                                //scope: this.controller
                            },
                            beforequery: function(q){
                                delete q.combo.lastQuery;
                            }
                        }                                                                        
                    },{
                        xtype: 'datefield',
                        name: 'cancelDate',                        
                        format: 'Y-m-d',
                        fieldLabel: 'Due Date',
                        editable: false,
                        bind: {
                            value: '{theCM.cancelDate}'
                        }
                        //renderer: Ext.util.Format.dateRenderer('F j, Y, h:i:s a')
                    },{
                        xtype: 'combo',
                        name: 'status',                        
                        fieldLabel: 'Status',
                        displayField: 'label',
                        valueField: 'value',
                        //matchFieldWidth: false,
                        editable: false,
                        selectOnFocus: false,                        
                        forceSelection: false,
                        //msgTarget: 'side',
                        pageSize: 0,
                        lastQuery: '',
                        minChars: 1,
                        queryMode: 'local',
                        //queryParam: 'filter',
                        //triggerAction: 'all',
                        store: ['Open', 'Closed', 'Hold'],                                                
                        bind: {                                                                                
                            value: '{theCM.status}',
                            disabled: '{!isAdmin}'
                        },       
                        /*
                        plugins: [{
                            ptype: "cleartrigger"
                        }],
                        */
                        listeners: {                            
                            select: {
                                //fn: 'onCustomerSelected',
                                //scope: this.controller
                            },
                            beforequery: function(q){
                                delete q.combo.lastQuery;
                            }
                        }                                                                        
                    },{
                        xtype: 'combo',
                        name: 'shipvia',                        
                        fieldLabel: 'Ship Via',
                        fieldCls: 'required',
                        width: 240,
                        displayField: 'label',
                        valueField: 'value',
                        matchFieldWidth: false,
                        //editable: false,
                        selectOnFocus: false,
                        forceSelection: false,
                        //msgTarget: 'side',
                        pageSize: 0,
                        lastQuery: '',
                        minChars: 1,
                        queryMode: 'local',
                        //queryParam: 'filter',
                        //triggerAction: 'all',
                        //store: ['00', 'OS', 'SA'],                                                                 
                        bind: {                     
                            store: '{shipvias}',                                                           
                            value: '{theCM.shipvia}'
                        },           
                        listConfig: {
                            loadindText: 'Searching...',
                            emptyText: 'No matching items found.',
                            width: 200
                        },                
                        /*
                        plugins: [{
                            ptype: "cleartrigger"
                        }],
                        */
                        listeners: {                            
                            select: {
                                //fn: 'onCustomerSelected',
                                //scope: this.controller
                            },
                            beforequery: function(q){
                                delete q.combo.lastQuery;
                            }
                        }                                                                        
                    },{
                        xtype: 'textfield',
                        name: 'void',
                        fieldLabel: 'Void',                        
                        bind: {
                            value: '{theCM.void}'
                        }
                    },{
                        xtype: 'datefield',
                        name: 'voidDate',                        
                        format: 'Y-m-d',
                        fieldLabel: 'Void Date',
                        //editable: false,
                        bind: {
                            value: '{theCM.voidDate}'
                        }
                        //renderer: Ext.util.Format.dateRenderer('F j, Y, h:i:s a')
                    },{
                        xtype: 'textfield',
                        name: 'voidReason',
                        fieldLabel: 'Void Reason',                        
                        selectOnFocus: false,
                        width: 240,
                        //flex: 1,
                        bind: {
                            value: '{theCM.voidReason}'
                        }
                    }
                    /*
                    ,{
                        xtype: 'textfield',
                        name: 'sosno',                        
                        fieldLabel: 'S.O Ship #',
                        width: 240,                        
                        selectOnFocus: false,
                        //flex: 1,
                        bind: {
                            value: '{theCM.sosno}'
                        }
                    }
                    */
                    ]
                },{
                    responsiveCls: 'small-100',
                    //width: '30%',
                    margin: '0 20 0 0',
                    layout: {
                        type: 'table',
                        columns: 4,
                        tableAttrs: {
                            style: {}
                        }
                    },
                    defaultType: 'numberfield',
                    defaults: {
                        width: 220,
                        constrain: true,
                        margin: '0 10 3 0',                        
                        labelWidth: 90,
                        selectOnFocus: false,
                        forceSelection: false,
                        // Remove spinner buttons, and arrow key and mouse wheel listeners
                        //hideTrigger: true,
                        keyNavEnabled: false,
                        mouseWheelEnabled: false,
                        editable: false
                        //minHeight: 720,
                        //padding: '10 10 0 10'
                    },
                    items: [{                        
                        xtype: 'currencyfield',
                        name: 'price1',
                        name: 'subtotal',
                        fieldLabel: 'Sub Total',      
                        fieldCls: 'emphasized',
                        labelWidth: 70,                        
                        width: 200,
                        editable: true,
                        //minValue: 0,                        
                        // Remove spinner buttons, and arrow key and mouse wheel listeners
                        hideTrigger: true,
                        keyNavEnabled: false,
                        mouseWheelEnabled: false,
                        bind: {
                            value: '{theCM.subtotal}'
                        },
                        validator: function(val) {
                            var rawVal = val.replace(/[^0-9]/g,''),
                                errMsg = val + " is not a valid number";
                            // if the numeric value is not 10 digits return an error message
                            return (rawVal >= 0) ? true : errMsg;
                        }
                    },{
                        xtype: 'combo',
                        name: 'paymentcode',                        
                        fieldLabel: 'PMT Method',
                        fieldCls: 'required',
                        width: 240,
                        displayField: 'label',
                        valueField: 'value',
                        matchFieldWidth: false,
                        //editable: false,
                        //msgTarget: 'side',
                        pageSize: 0,
                        lastQuery: '',
                        minChars: 1,
                        queryMode: 'local',
                        //queryParam: 'filter',
                        //triggerAction: 'all',
                        //store: ['00', 'OS', 'SA'],                                                
                        bind: {                     
                            store: '{paymentcodes}',                                 
                            value: '{theCM.paymentcode}'
                        },     
                        listConfig: {
                            loadindText: 'Searching...',
                            emptyText: 'No matching items found.',
                            width: 200
                        },              
                        /*        
                        plugins: [{
                            ptype: "cleartrigger"
                        }],
                        */
                        listeners: {                            
                            select: {
                                //fn: 'onCustomerSelected',
                                //scope: this.controller
                            },
                            beforequery: function(q){
                                delete q.combo.lastQuery;
                            }
                        }                                                                        
                    },{     
                        xtype: 'currencyfield',                                                   
                        name: 'total',
                        fieldLabel: 'Total',   
                        labelWidth: 80,   
                        fieldCls: 'emphasized',
                        //minValue: 0,                        
                        colspan: 2,
                        bind: {
                            value: '{theCM.total}'
                        }
                    },{     
                        xtype: 'currencyfield',                                                         
                        name: 'discount',
                        fieldLabel: 'Discount',     
                        labelWidth: 70,       
                        width: 200,                                                   
                        //minValue: 0,
                        // Remove spinner buttons, and arrow key and mouse wheel listeners
                        hideTrigger: true,
                        keyNavEnabled: false,
                        mouseWheelEnabled: false,
                        bind: {
                            value: '{theCM.discount}'
                        }
                    },{
                        xtype: 'combo',
                        name: 'term',                        
                        fieldLabel: 'Term',
                        fieldCls: 'required',
                        width: 240,
                        displayField: 'label',
                        valueField: 'value',
                        //matchFieldWidth: false,
                        //editable: false,
                        //msgTarget: 'side',
                        pageSize: 0,
                        lastQuery: '',
                        minChars: 1,
                        queryMode: 'local',
                        //queryParam: 'filter',
                        //triggerAction: 'all',
                        //store: ['00', 'OS', 'SA'],                           
                        bind: {                     
                            store: '{terms}',                                                              
                            value: '{theCM.term}'
                        },            
                        /*                                    
                        plugins: [{
                            ptype: "cleartrigger"
                        }],
                        */
                        listeners: {                            
                            select: {
                                //fn: 'onCustomerSelected',
                                //scope: this.controller
                            },
                            beforequery: function(q){
                                delete q.combo.lastQuery;
                            }
                        }                                                                        
                    },{     
                        xtype: 'currencyfield',                                                      
                        name: 'paidamt',                        
                        fieldLabel: 'Applied Amt',
                        labelWidth: 80,
                        fieldCls: 'emphasized',
                        readOnly: false,
                        //minValue: 0,                        
                        bind: {
                            value: '{theCM.paidamt}'
                        }
                    },{
                        xtype: 'combo',
                        name: 'account',                        
                        fieldLabel: 'Account',                        
                        displayField: 'label',
                        valueField: 'value',
                        //matchFieldWidth: false,
                        //editable: false,
                        width: 220,
                        //msgTarget: 'side',
                        pageSize: 0,
                        lastQuery: '',
                        minChars: 1,
                        queryMode: 'local',
                        //queryParam: 'filter',
                        //triggerAction: 'all',
                        //store: ['00', 'OS', 'SA'],                                                
                        bind: {                     
                            //store: '{account}',      
                            store: [],                            
                            value: '{theCM.account}'
                        },        
                        /*                
                        plugins: [{
                            ptype: "cleartrigger"
                        }],
                        */
                        listeners: {                            
                            select: {
                                //fn: 'onCustomerSelected',
                                //scope: this.controller
                            },
                            beforequery: function(q){
                                delete q.combo.lastQuery;
                            }
                        }                                                                        
                    },{     
                        xtype: 'currencyfield',                                                      
                        name: 'misc',
                        fieldLabel: 'Misc',      
                        labelWidth: 70,      
                        width: 200,     
                        editable: true,                                              
                        // Remove spinner buttons, and arrow key and mouse wheel listeners
                        hideTrigger: true,
                        keyNavEnabled: false,
                        mouseWheelEnabled: false,
                        bind: {
                            value: '{theCM.misc}'
                        }
                    },{
                        xtype: 'combo',
                        name: 'factor',                        
                        fieldLabel: 'Factor',                        
                        displayField: 'label',
                        valueField: 'value',
                        width: 240,
                        //matchFieldWidth: false,
                        //editable: false,
                        //msgTarget: 'side',
                        pageSize: 0,
                        lastQuery: '',
                        minChars: 1,
                        queryMode: 'local',
                        //queryParam: 'filter',
                        //triggerAction: 'all',
                        //store: ['00', 'OS', 'SA'],                                                
                        bind: {                     
                            //store: '{factors}',      
                            store: [],                            
                            value: '{theCM.factor}'
                        },           
                        /*             
                        plugins: [{
                            ptype: "cleartrigger"
                        }],
                        */
                        listeners: {                            
                            select: {
                                //fn: 'onCustomerSelected',
                                //scope: this.controller
                            },
                            beforequery: function(q){
                                delete q.combo.lastQuery;
                            }
                        }                                                                        
                    },{     
                        xtype: 'currencyfield',                                                   
                        name: 'bal',
                        fieldLabel: 'Balance',      
                        labelWidth: 80,
                        fieldCls: 'emphasized',
                        //minValue: 0,
                        readOnly: false,                        
                        bind: {
                            value: '{theCM.bal}'
                        }
                    },{
                        xtype: 'combo',
                        name: 'memocode',                        
                        fieldLabel: 'Memo Code',
                        displayField: 'label',
                        valueField: 'value',
                        //matchFieldWidth: false,
                        //editable: false,
                        //msgTarget: 'side',
                        pageSize: 0,
                        lastQuery: '',
                        minChars: 1,
                        queryMode: 'local',
                        //queryParam: 'filter',
                        //triggerAction: 'all',
                        //store: ['00', 'OS', 'SA'],                                                
                        bind: {                     
                            store: '{memocodes}',                                 
                            value: '{theCM.memocode}'
                        },
                        /*                                                 
                        plugins: [{
                            ptype: "cleartrigger"
                        }],
                        */
                        listeners: {                            
                            select: {
                                //fn: 'onCustomerSelected',
                                //scope: this.controller
                            },
                            beforequery: function(q){
                                delete q.combo.lastQuery;
                            }
                        }                                                                        
                    },{     
                        xtype: 'currencyfield',                                                     
                        name: 'freight',
                        fieldLabel: 'Freight',                       
                        labelWidth: 70, 
                        width: 200,     
                        colspan: 4,                                  
                        //minValue: 0,                    
                        // Remove spinner buttons, and arrow key and mouse wheel listeners
                        hideTrigger: true,
                        keyNavEnabled: false,
                        mouseWheelEnabled: false,
                        bind: {
                            value: '{theCM.freight}'
                        }
                    },{
                        xtype: 'textfield',
                        name: 'CreateUser',
                        fieldLabel: 'C. User',                        
                        labelWidth: 70, 
                        readOnly: false,
                        width: 200,
                        //flex: 1,
                        bind: {
                            value: '{theCM.CreateUser}'
                        }
                    },{
                        xtype: 'datefield',
                        name: 'CreateTime',
                        fieldLabel: 'C. Time',                        
                        //flex: 1,
                        width: 240,
                        hideTrigger: true,
                        editable: true,
                        readOnly: true,
                        format: 'Y-m-d h:i',
                        bind: {
                            value: '{theCM.CreateTime}'
                        }
                    },{
                        xtype: 'textfield',
                        name: 'userName',
                        fieldLabel: 'U. User',                        
                        //radOnly: false,
                        labelWidth: 80,
                        //flex: 1,
                        bind: {
                            value: '{theCM.userName}'
                        }
                    },{
                        xtype: 'datefield',
                        name: 'userTime',
                        fieldLabel: 'U. Time',                        
                        width: 220,
                        //flex: 1,
                        editable: true,
                        readOnly: true,
                        hideTrigger: true,
                        format: 'Y-m-d h:i',
                        bind: {
                            value: '{theCM.userTime}'
                        }
                    }]
                },{
                    responsiveCls: 'small-100',
                    //width: '30%',
                    layout: {
                        type: 'table',
                        columns: 3,
                        tableAttrs: {
                            style: {
                                //border: '1px solid black'
                            }
                        }
                    },
                    defaultType: 'combobox',
                    defaults: {             
                        width: 320,           
                        constrain: true,
                        margin: '0 10 3 0',                        
                        labelWidth: 70,
                        editable: false
                        //minHeight: 720,
                        //padding: '10 10 0 10'
                    },
                    items: [{
                        xtype: 'combo',
                        name: 'customer',
                        fieldLabel: 'Customer',
                        fieldCls: 'required',                
                        displayField: 'label',
                        valueField: 'value',            
                        //selectOnFocus: false,
                        //allowBlank: true,
                        //forceSelection: true,
                        editable: false,
                        readOnly: true,     
                        pageSize: 50,
                        matchFieldWidth: false,
                        //msgTarget: 'side',                        
                        minChars: 1,                        
                        queryMode: 'local',                        
                        //queryParam: 'filter',
                        lastQuery: '',
                        autoLoadOnValue: true,
                        //triggerAction: 'all',                        
                        store: 'memCustomers',
                        remoteStore: 'Customers',
                        
                        listConfig: {
                            loadindText: 'Searching...',
                            emptyText: 'No matching items found.',
                            width: 320
                        },                        
                        plugins: [{
                            ptype: "cleartrigger"
                        }],                        
                        bind: {
                            //store: '{customers}',
                            value: '{theCM.customer}'
                        },                                                
                        listeners: {
                            
                            change: {
                                fn: 'onBillToChanged',
                                scope: this.controller
                            }
                            /*
                            select: {
                                fn: 'onCustomerSelected',
                                scope: this.controller
                            },
                            beforequery: function(q){
                                delete q.combo.lastQuery;
                            }, 
                            triggerClear: {
                                fn: 'onTriggerClear',
                                scope: this.controller
                            }
                            */
                        }
                    },
                    {
                        xtype: 'combo',
                        name: 'shipTo',
                        width: 340,
                        fieldLabel: 'Store',
                        displayField: 'label',
                        valueField: 'value',
                        editable: false,
                        readOnly: true,
                        //selectOnFocus: false,
                        //disabled: true,                        
                        //forceSelection: true,
                        //matchFieldWidth: false,
                        //msgTarget: 'side',
                        minChars: 1,
                        queryMode: 'local',
                        //queryParam: 'filter',
                        //triggerAction: 'all',
                        //store: ['00', 'OS', 'SA'],
                        listConfig: {
                            loadindText: 'Searching...',
                            emptyText: 'No matching items found.',
                            width: 320
                        },
                        bind: {
                            store: '{customerStores}',                            
                            value: '{theCM.shipTo}'
                        },
                        listeners: {
                            
                            change: {
                                fn: 'onShipToChanged',
                                scope: this.controller
                            }
                            
                        }
                    },  
                    {
                        xtype: 'box',
                        margin: '0 20 3 0',
                        width: 10
                    },                                                                            
                    {
                        xtype: 'component',
                        name: 'customerAddress',                        
                        width: 320,                        
                        height: 93,
                        style: {
                            //border: '1px solid #cfcfcf'
                        },
                        tpl: addressTpl,
                        bind: {
                            data: '{theBillTo}'
                        }
                    },{
                        xtype: 'component',
                        name: 'storeAddress',
                        width: 340,
                        height: 93,
                        style: {
                            //border: '1px solid #cfcfcf'
                        },
                        tpl: addressTpl,
                        bind: {
                            data: '{theStore}'
                        }
                    },
                    {
                        xtype: 'box',
                        width: 10
                    }]
                },{
                    responsiveCls: 'small-100',
                    //width: '30%',
                    layout: {
                        type: 'table',
                        columns: 2,
                        tableAttrs: {
                            style: {
                                //border: '1px solid black'
                            }
                        }
                    },
                    defaultType: 'textarea',
                    defaults: {             
                        //width: 220,           
                        constrain: true,
                        margin: '0 10 3 0',                        
                        labelWidth: 70
                        //editable: false          
                        //minHeight: 720,
                        //padding: '10 10 0 10'
                    },
                    items: [{
                        xtype: 'textarea',
                        name: 'memo',
                        fieldLabel: 'Memo',                        
                        selectOnFocus: false,                        
                        width: 450,       
                        height: 140,                 
                        bind: {
                            value: '{theCM.memo}'
                        }
                    },
                    {
                        xtype: 'textarea',
                        name: 'housememo',
                        fieldLabel: 'H.Memo',     
                        labelWidth: 80,                   
                        selectOnFocus: false,                        
                        width: 450,                    
                        height: 140,    
                        bind: {
                            value: '{theCM.housememo}'
                        }
                    }]
                }]
            },
            {
                xtype: "grid",                
                reference: "cm-grid",
                //title: 'Detail',
                iconCls: 'x-fa fa-th',                
                region: 'center',                             
                //collapseFirst: true,
                //collapseMode: 'mini',                              
                scrollable: true,                         
                flex: 3,
                style: {
                    borderTop: '1px solid #cfcfcf',
                    borderBottom: '1px solid #cfcfcf'
                },

                header: {
                    title: 'Detail',
                    iconCls: 'x-fa fa-th',  
                    titlePosition: 2,
                    titleAlign: 'left',
                    items: [{
                        xtype: 'button',
                        //text: 'Expand all',
                        iconCls: 'x-fa fa-compress',
                        pressed: false,
                        enableToggle: true,
                        toggleHandler: function(button, pressed) {
                            var grid = button.up('grid');
                            var override = grid.getPlugin('cmRowExpander');
                    
                            //console.log('toggle', this, override);
                            if (!pressed) {
                                //button.setText('Collapse all');
                                button.setIconCls('x-fa fa-compress');
                                override.expandAll();                            
                            } else {
                                //button.setText('Expand all');    
                                button.setIconCls('x-fa fa-expand'); 
                                override.collapseAll();
                            }
                        }
                    },{
                        xtype: 'tbspacer',
                        width: 10
                    }]
                },

                bind: {
                    selection: '{selection}',
                    store: '{theCM.CreditMemoDetails}'
                },

                listeners: {    
                    render: {
                        fn: 'onGridRender'
                    },                  
                    itemcontextmenu: {
                        fn: 'onItemContextMenu',
                        scope: this.controller                        
                    },                         
                    selectionchange: {
                        fn: 'onSelectionChanged',
                        scope: this.controller
                    },                    
                    edit: {
                        fn: 'onRowEditing',
                        scope: this.controller
                    }                    
                    
                },

                columns: me.buildGridColumns(),

                selModel: {
                    //type: 'checkboxmodel',                    
                    mode: 'MULTI',
                    pruneRemoved: false
                },

                viewConfig: {
                    loadMask: true,
                    stripeRows: true,
                    trackOver: true,
                    preserveScrollOnRefresh: true,
                    preserveScrollOnReload: true,
                    deferInitialRefresh: true,
                    emptyText: '<h1 style="margin: 20px">No matching results</h1>',
                    /*
                    getRowClass: function(a, g, f, h){
                        return "custom-row-style";
                    },
                    */
                    listeners: {
                        refresh: function(view, e){
                            var expander = view.ownerCt.getPlugin('cmRowExpander');
                            expander.expandAll();    
                                    
                            view.getScrollable().scrollTo(0, 0);
                            view.getSelectionModel().select(0);
                        }
                        /*  
                        render: function(view){
                            //var view = grid.getView();
                            view.tip = Ext.create('Ext.tip.ToolTip', {
                                // The overall target element.
                                target: view.el,
                                // Each grid row causes its own separate show and hide.
                                //delegate: view.itemSelector,
                                delegate: view.cellSelector,
                                // Moving within the row should not hide the tip.
                                trackMouse: true,
                                // Render immediately so that tip.body can be referenced prior to the first show.
                                renderTo: Ext.getBody(),
                                listeners: {
                                    // Change content dynamically depending on which element triggered the show.
                                    beforeshow: function updateTipBody(tip) {
                                        var trigger = tip.triggerElement,
                                            parent = tip.triggerElement.parentElement,
                                            columnTitle = view.getHeaderByCell(trigger).text,
                                            columnDataIndex = view.getHeaderByCell(trigger).dataIndex,
                                            columnText = view.getRecord(parent).get(columnDataIndex);

                                        if(!Ext.isEmpty(columnText)){
                                            var xf = Ext.util.Format;

                                            tip.update(columnText);
                                        }
                                        else {
                                            return false;
                                        }

                                    }
                                }
                            });
                        } 
                        */                       
                    }                    
                },
                
                features: [{
                    ftype: 'groupingsummary',
                    enableGroupingMenu: true,
                    showSummaryRow: true                   
                },{
                    ftype: 'summary',
                    dock: 'bottom'
                }],                
               
                plugins: [{
                    ptype: 'rowediting',
                    pluginId: 'cmGridRowEdit',     
                    clicksToMoveEditor: 1,                                           
                    autoCancel: false
                },{
                    //ptype: 'allrowexpander',
                    ptype: 'rowexpander',
                    //bodyBefore: true,
                    expandOnDblClick: false,
                    pluginId: 'cmRowExpander',
                    rowBodyTpl: new Ext.XTemplate(
                        '<div class="item-boxer" >',
                            '<div class="box-row" style="height:30px">',
                                //'<div class="box nb center" style="width:40px;"></div>',
                                '<div class="box ab center" style="width:59px;">Desc.</div>',
                                '<div class="box ab center" style="width:319px;">{descript}</div>',
                                '<div class="box ab">',
                                    '<div class="item-boxer" style="height:30px">',
                                        '<div class="box rb" style="font-weight:bold;width:50px;padding-left:10px;">{size1}</div>',
                                        '<div class="box rb" style="font-weight:bold;width:50px;padding-left:10px;">{size2}</div>',
                                        '<div class="box rb" style="font-weight:bold;width:50px;padding-left:10px;">{size3}</div>',
                                        '<div class="box rb" style="font-weight:bold;width:50px;padding-left:10px;">{size4}</div>',
                                        '<div class="box rb" style="font-weight:bold;width:50px;padding-left:10px;">{size5}</div>',
                                        '<div class="box rb" style="font-weight:bold;width:50px;padding-left:10px;">{size6}</div>',
                                        '<div class="box rb" style="font-weight:bold;width:50px;padding-left:10px;">{size7}</div>',
                                        '<div class="box rb" style="font-weight:bold;width:50px;padding-left:10px;">{size8}</div>',
                                        '<div class="box rb" style="font-weight:bold;width:50px;padding-left:10px;">{size9}</div>',
                                        '<div class="box rb" style="font-weight:bold;width:50px;padding-left:10px;">{size10}</div>',
                                        '<div class="box rb" style="font-weight:bold;width:50px;padding-left:10px;">{size11}</div>',
                                        '<div class="box nb" style="font-weight:bold;width:49px;padding-left:10px;">{size12}</div>',
                                        //'<div class="box nb center" style="width:82px;"></div>',
                                    '</div>',
                                '</div>',

                                '<div class="box ab" style="font-weight:bold;width:80px;"></div>',
                                '<div class="box ab center" style="font-weight:bold;width:100px;">{extPrice:usMoney}</div>',                                
                                '<div class="box ab">',
                                    '<div class="item-boxer" style="height:30px">',
                                        '<div class="box rb center" style="width:76px;">{sod_totalUnit}</div>',
                                        '<div class="box rb center" style="width:100px;">{sod_cancelDate}</div>',
                                        '<div class="box rb center" style="width:100px;">{sono}</div>',
                                        '<div class="box rb center" style="width:100px;">{sosno}</div>', 
                                        '<div class="box rb center" style="width:100px;">{id}</div>',
                                        '<div class="box rb center" style="width:100px;">{sodid}</div>',
                                        '<div class="box rb" style="width:80px;padding-left:10px;">{[Ext.util.Format.usMoney(values.price5 * values.totalUnit)]}</div>', 
                                        '<div class="box rb" style="width:80px;padding-left:10px;">{[Ext.util.Format.usMoney(values.style_price * values.totalUnit)]}</div>',
                                        /*
                                        '<div class="box nb center" style="width:100px;"></div>', 
                                        */
                                        '<div class="box rb center" style="width:100px;"></div>', 
                                        '<div class="box rb center" style="width:100px;"></div>', 
                                        '<div class="box rb center" style="width:100px;"></div>',                                         
                                        '<div class="box rb center" style="width:100px;"></div>', 
                                        '<div class="box nb center" style="width:100px;">{line}</div>', 
                                    '</div>',
                                '</div>',                                
                            '</div>',                                                      
                        '</div>',                        
                        {
                            formatChange: function(v) {
                                var color = v >= 0 ? 'green' : 'red';
        
                                return '<span style="color: ' + color + ';">' +
                                    Ext.util.Format.usMoney(v) + '</span>';
                            }
                        })
                },{
                    ptype: "gridfilters"
                }
                /*
                {
                    ptype: 'grid-exporter'
                }
                */
                ]
            }]                    
        });

        me.callParent(arguments);        
    },          
        
    buildGridColumns: function(){
        var me = this;
        return [{
            xtype: 'rownumberer',
            text: 'Line',
            width: 60,                        
            menuDisabled: true
        },        
        {
            text: "ID",
            dataIndex: "id",            
            locked: false,
            hidden: true,
            filter: {
                type: "number"
            },
            renderer: function(f, e, a){
                return f;
            }
        },
        {
            text: " ",
            menuDisabled: true,
            sortable: false,
            columns: [
                {
                    text: "Style",
                    width: 160, 
                    dataIndex: "style",        
                    menuDisabled: true,
                    sortable: false,    
                    filter: {
                        type: 'string'
                    },
                    editor: {
                        xtype: "combo",
                        name: 'style',                
                        fieldCls: 'required',                
                        //labelWidth: 50,
                        width: 160,                             
                        bind: {
                            readOnly: '{isEdit}',
                            //value: '{theTransfer.style}'
                        },                        
                        store: 'memStyles',
                        remoteStore: 'Styles',
                        valueField: 'value',
                        displayField: 'label',
                        //editable: false,
                        matchFieldWidth: false,
                        autoLoadOnValue: true,
                        allowBlank: false,                
                        //forceSelection: false,
                        //selectOnFocus: false,
                        //selectOnTab: false,
                        pageSize: 50,
                        minChars: 1,
                        queryMode: 'local',
                        //queryParam: 'filter',
                        //queryDelay: 800,
                        //triggerAction: 'all',
                        lastQuery: '',
                        listConfig: {
                            loadindText: 'Searching...',
                            emptyText: 'No matching items found.',
                            width: 320
                        },                        
                        plugins: [{
                            ptype: "cleartrigger"
                        }],
                        
                        listeners: {
                            
                            beforequery: {
                                fn: function(qe){
                                    //delete qe.combo.lastQuery;
                                }
                            },  
                            /*                                              
                            select: {
                                fn: 'onStyleComboSelected',
                                scope: this.controller
                            },
                            */
                            change: function(c, nv, ov){                        
                                c.getStore().load();
                            },                     
                            triggerClear: function(c){
                                c.getStore().load();                                
                            }
                            
                        }
                    }
                },
                {
                    text: "Color",
                    width: 160, 
                    dataIndex: "color",       
                    menuDisabled: true,
                    sortable: false,     
                    filter: {
                        type: 'string'
                    },
                    editor: {
                        xtype: "combo",
                        name: 'color',                                
                        fieldCls: 'required',                
                        width: 470,                
                        valueField: 'value',
                        displayField: 'label',
                        bind: {
                            readOnly: '{isEdit}',
                            //value: '{theTransfer.color}'
                        },                        
                        store: 'memColors',
                        remoteStore: 'Colors',
                        matchFieldWidth: false,
                        autoLoadOnValue: true,
                        allowBlank: false,
                        //forceSelection: true,
                        selectOnFocus: false,
                        pageSize: 50,
                        minChars: 1,
                        queryMode: 'local',
                        //queryParam: 'filter',
                        //queryDelay: 800,
                        //triggerAction: 'all',
                        lastQuery: '',
                        listConfig: {
                            loadindText: 'Searching...',
                            emptyText: 'No matching items found.',
                            width: 320
                        },                        
                        plugins: [{
                            ptype: "cleartrigger"
                        }],                        
                        listeners: {
                            
                            beforequery: {
                                fn: function(qe){
                                    delete qe.combo.lastQuery;
                                }
                            },       
                            /*             
                            select: {
                                fn: 'onColorComboSelected',
                                scope: this.controller
                            },
                            */
                            change: function(c){                        
                                c.getStore().load();
                            },                     
                            triggerClear: function(c){
                                c.getStore().load();                                
                            }
                            
                        }
                    },
                    //summaryType: 'count',
                    summaryRenderer: function(value, data, index){
                        return "<div style='font-weight:bold;'>Total:</div>";
                    }
                }
            ]
        },         
        {
            xtype: 'numbercolumn',
            //header: "unit1",
            dataIndex: "unit1",
            width: 50,                     
            menuDisabled: true,
            sortable: false,  
            format: '0,000',    
            editor: {
                xtype: 'numberfield',
                maxValue: 0,
                hideTrigger: true                
            },
            renderer: this.numberRenderer,
            summaryType: 'sum',
            summaryRenderer: this.summaryRenderer
        },
        {
            xtype: 'numbercolumn',
            header: "",
            dataIndex: "unit2",
            width: 50,       
            menuDisabled: true,
            sortable: false,    
            format: '0,000',
            editor: {
                xtype: 'numberfield',
                maxValue: 0,
                hideTrigger: true,
            },
            renderer: this.numberRenderer,
            summaryType: 'sum',
            summaryRenderer: this.summaryRenderer
        },
        {
            xtype: 'numbercolumn',
            header: "",
            dataIndex: "unit3",
            width: 50,   
            hideTrigger: true,
            menuDisabled: true,
            sortable: false,        
            format: '0,000',   
            editor: {
                xtype: 'numberfield',
                maxValue: 0,
                hideTrigger: true,
            },
            renderer: this.numberRenderer,
            summaryType: 'sum',
            summaryRenderer: this.summaryRenderer
        }, 
        {
            xtype: 'numbercolumn',
            header: "",
            dataIndex: "unit4",
            width: 50,     
            menuDisabled: true,
            sortable: false,      
            format: '0,000',  
            editor: {
                xtype: 'numberfield',
                maxValue: 0,
                hideTrigger: true
            },
            renderer: this.numberRenderer,
            summaryType: 'sum',
            summaryRenderer: this.summaryRenderer
        },
        {
            xtype: 'numbercolumn',
            header: "",
            dataIndex: "unit5",
            width: 50,       
            menuDisabled: true,
            sortable: false,    
            format: '0,000',
            editor: {
                xtype: 'numberfield',
                maxValue: 0,
                hideTrigger: true
            },
            renderer: this.numberRenderer,
            summaryType: 'sum',
            summaryRenderer: this.summaryRenderer
        },
        {
            xtype: 'numbercolumn',
            header: "",
            dataIndex: "unit6",
            width: 50,    
            menuDisabled: true,
            sortable: false,       
            format: '0,000',
            editor: {
                xtype: 'numberfield',
                maxValue: 0,
                hideTrigger: true
            },
            renderer: this.numberRenderer,
            summaryType: 'sum',
            summaryRenderer: this.summaryRenderer
        },
        {
            xtype: 'numbercolumn',
            header: "",
            dataIndex: "unit7",
            width: 50,  
            menuDisabled: true,
            sortable: false,         
            format: '0,000',
            editor: {
                xtype: 'numberfield',
                maxValue: 0,
                hideTrigger: true
            },
            renderer: this.numberRenderer,
            summaryType: 'sum',
            summaryRenderer: this.summaryRenderer
        },
        {
            xtype: 'numbercolumn',
            header: "",
            dataIndex: "unit8",
            menuDisabled: true,
            sortable: false,
            width: 50,           
            format: '0,000', 
            editor: {
                xtype: 'numberfield',
                maxValue: 0,
                hideTrigger: true
            },
            renderer: this.numberRenderer,
            summaryType: 'sum',
            summaryRenderer: this.summaryRenderer
        }, 
        {
            xtype: 'numbercolumn',
            header: "",
            dataIndex: "unit9",
            menuDisabled: true,
            sortable: false,
            width: 50,           
            format: '0,000',
            editor: {
                xtype: 'numberfield',
                maxValue: 0,
                hideTrigger: true
            },
            renderer: this.numberRenderer,
            summaryType: 'sum',
            summaryRenderer: this.summaryRenderer
        },
        {
            xtype: 'numbercolumn',
            header: "",
            dataIndex: "unit10",
            menuDisabled: true,
            sortable: false,
            width: 50,           
            format: '0,000', 
            editor: {
                xtype: 'numberfield',
                maxValue: 0,
                hideTrigger: true
            },
            renderer: this.numberRenderer,
            summaryType: 'sum',
            summaryRenderer: this.summaryRenderer
        },        
        {
            xtype: 'numbercolumn',
            header: "",
            dataIndex: "unit11",
            menuDisabled: true,
            sortable: false,
            width: 50,       
            format: '0,000',     
            editor: {
                xtype: 'numberfield',
                maxValue: 0,
                hideTrigger: true
            },
            renderer: this.numberRenderer,
            summaryType: 'sum',
            summaryRenderer: this.summaryRenderer
        },
        {
            xtype: 'numbercolumn',
            header: "",
            dataIndex: "unit12",
            menuDisabled: true,
            sortable: false,
            width: 50,           
            format: '0,000',   
            editor: {
                xtype: 'numberfield',
                maxValue: 0,
                hideTrigger: true
            },
            renderer: this.numberRenderer,
            summaryType: 'sum',
            summaryRenderer: this.summaryRenderer
        },
        /*
        {
            xtype: 'numbercolumn',
            header: "",
            dataIndex: "unit13",
            menuDisabled: true,
            sortable: false,
            width: 50,           
            hidden: true,    
            format: '0,000',                         
            renderer: function(f, e, a){
                return f;
            }
        }, 
        {
            xtype: 'numbercolumn',
            header: "",
            dataIndex: "unit14",
            menuDisabled: true,
            sortable: false,
            width: 50,           
            hidden: true,    
            format: '0,000',                         
            renderer: function(f, e, a){
                return f;
            }
        },
        {
            xtype: 'numbercolumn',
            header: "",
            dataIndex: "unit5",
            menuDisabled: true,
            sortable: false,
            width: 50,           
            hidden: true,    
            format: '0,000',                         
            renderer: function(f, e, a){
                return f;
            }
        },
        */
        {
            xtype: 'numbercolumn',
            text: "Total Qty",
            dataIndex: "totalUnit",
            width: 82,  
            menuDisabled: true,
            sortable: false,                     
            format: '0,000',
            renderer: this.numberRenderer,
            summaryType: 'sum',
            summaryRenderer: this.summaryRenderer
        },
        {
            text: "Price",               
            menuDisabled: true,
            sortable: false,
            columns:[
                {
                    xtype: 'numbercolumn',
                    text: "Ext.Price",
                    dataIndex: "price", 
                    align: 'center',           
                    menuDisabled: true,
                    sortable: false,
                    format: '$0,000.00',
                    editor: {
                        xtype: 'numberfield',
                        name: 'price'
                    },
                    //summaryType: 'sum',
                    summaryType: function(recs, values) {
                        var extPriceTotal = 0,
                            tpl = '<div style="font-weight:bold;">{0}</div>';

                        Ext.each(recs, function(rec){
                            var extPrice = rec.get('totalUnit') * rec.get('price');
                            extPriceTotal += extPrice;
                        });

                        return Ext.String.format(tpl, extPriceTotal != 0 ? Ext.util.Format.usMoney(extPriceTotal) : "");
                    }
                }
            ]
        },     
        {
            text: "OH",               
            menuDisabled: true,
            sortable: false,
            columns:[{
                text: "SO Qty",
                dataIndex: "ohs",  
                align: 'center',   
                width: 80, 
                menuDisabled: true,
                sortable: false,   
                format: '0,000'
            }]
        },  
        {
            text: "WH",               
            menuDisabled: true,
            sortable: false,
            columns:[{
                text: "Cancel",
                dataIndex: "warehouse",  
                width: 100,        
                align: 'center',  
                menuDisabled: true,
                sortable: false,
                editor: {
                    xtype: 'combo',                                
                    displayField: 'label',
                    valueField: 'value',                    
                    //selectOnFocus: false,                
                    forceSelection: false,
                    matchFieldWidth: false,
                    //msgTarget: 'side',
                    minChars: 1,
                    queryMode: 'local',
                    //queryParam: 'filter',
                    //triggerAction: 'all',
                    //store: ['00', 'OS', 'SA'],
                    bind: {
                        store: '{warehouses}'                    
                    },
                    
                    plugins: [{
                        ptype: "cleartrigger"
                    }],
                    
                    listConfig: {
                        loadindText: 'Searching...',
                        emptyText: 'No matching items found.',
                        width: 200
                    }                       
                }
            }]
        },
        {
            text: "Memo",
            menuDisabled: true,
            sortable: false,             
            columns: [{
                text: "SO # | Ship # | ID | SOD #",
                dataIndex: "memo",
                align: 'center',
                width: 400,
                //flex: 1,
                menuDisabled: true,
                sortable: false,  
                editor: {
                    xtype: 'textfield'
                },
                renderer: function(value, h, a){                
                    return value;
                }
            }]
        },                                                             
        {
            text: "DMG Reason",
            menuDisabled: true,
            sortable: false,             
            columns: [{
                text: "Price 5 | Orig. Price",
                dataIndex: "damagereason",  
                width: 160,        
                align: 'center',  
                menuDisabled: true,
                sortable: false,
                editor: {
                    xtype: 'combo',                                
                    displayField: 'label',
                    valueField: 'value',                    
                    //selectOnFocus: false,                
                    forceSelection: false,
                    matchFieldWidth: false,
                    //msgTarget: 'side',
                    minChars: 1,
                    queryMode: 'local',
                    //queryParam: 'filter',
                    //triggerAction: 'all',
                    //store: ['00', 'OS', 'SA'],
                    bind: {
                        store: '{dmgreasons}'                    
                    },                    
                    plugins: [{
                        ptype: "cleartrigger"
                    }],              
                    listConfig: {
                        loadindText: 'Searching...',
                        emptyText: 'No matching items found.',
                        width: 320
                    }                       
                }
            }]
        },
        /*
        {
            text: "Orig. Price",
            dataIndex: "style_price",
            width: 80, 
            menuDisabled: true,
            sortable: false,           
            formatter: 'usMoney',                        
            renderer: function(value, h, a){                
                return value;
            }
        },
        */    
        {
            text: 'Sales Rep 1',
            dataIndex: 'salesrep1',
            width: 100,
            menuDisabled: true,
            sortable: false,
            editor: {
                xtype: 'combo',                                                                
                displayField: 'label',
                valueField: 'value',
                //selectOnFocus: false,                
                forceSelection: false,
                matchFieldWidth: false,
                minChars: 1,
                queryMode: 'local',
                bind: {
                    //store: '{salesreps}'
                },
                store: [],
                /*   
                plugins: [{
                    ptype: "cleartrigger"
                }],
                */
                listConfig: {
                    loadindText: 'Searching...',
                    emptyText: 'No matching items found.',
                    width: 200
                }
                
            }
        }, 
        {
            xtype: 'numbercolumn',
            text: "Com. Rate 1",            
            dataIndex: "comrate1",            
            width: 100,
            menuDisabled: true,
            sortable: false,
            format: '$0,000.00',
            editor: {
                xtype: 'numberfield'
            }
        }, 
        {
            text: 'Sales Rep 2',
            dataIndex: 'salesrep2',
            width: 100,
            menuDisabled: true,
            sortable: false,
            editor: {
                xtype: 'combo',                                                            
                displayField: 'label',
                valueField: 'value',
                //selectOnFocus: false,                
                forceSelection: false,
                matchFieldWidth: false,
                minChars: 1,
                queryMode: 'local',
                store: [],
                bind: {
                    //store: '{salesreps}'
                },
                /*
                plugins: [{
                    ptype: "cleartrigger"
                }],
                */
                listConfig: {
                    loadindText: 'Searching...',
                    emptyText: 'No matching items found.',
                    width: 200
                }                
            }
        }, 
        {
            xtype: 'numbercolumn',
            text: "Com. Rate 2",
            dataIndex: "comrate2",            
            menuDisabled: true,
            sortable: false,
            format: '$0,000.00',
            editor: {
                xtype: 'numberfield'
            }
        }, 
        {
            text: "Inv #/Line",
            dataIndex: "invoiceNO",
            menuDisabled: true,
            sortable: false,
            //width: 120,
            renderer: function(value, h, a){                
                return value;
            }
        },
        {
            text: "SO Type/Line",
            dataIndex: "so_type",
            menuDisabled: true,
            sortable: false,
            //width: 120,
            renderer: function(value, h, a){                
                return value;
            }
        }];
    },

    numberRenderer: function(value, data, field) {        

        return value != 0 ? Ext.util.Format.number(value, '0,000') : "";
    },

    summaryRenderer: function(value, data, field) {
        var tpl = '<div style="font-weight:bold;">{0}</div>';
        return Ext.String.format(tpl, value != 0 ? Ext.util.Format.number(value, '0,000') : "");
    }

});
