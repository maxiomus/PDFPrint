/**
 * This view is an example list of people.
 */
Ext.define('CM.view.main.List', {
    extend: 'Ext.grid.Panel',

    requires: [
        'CM.view.main.ListController',
        'CM.view.main.ListModel',
        'Ext.grid.plugin.RowExpander',
        'Ext.overrides.grid.plugin.RowExpander'
    ],

    xtype: "mainlist",

    controller: 'mainlist',
    viewModel: {
        type: 'mainlist'
    },
    
    cls: "shadow-panel",

    //title: "Macy's",
    header: false,    
    margin: '0 0 0 4',

    defaultFocus: 'tracking-search',

    /*
    tbar: {
        //weight: 101,
        style: {
            //'background-color': '#E4E5E7'
        },
        items: [{
            xtype: 'segmentedbutton',
            name: 'scan-type',
            
            items: [{
                text: 'Tracking #',
                ui: 'default',
                width: 80,
                pressed: true
            },{
                text: 'Order #',
                ui: 'default',
                width: 80
            }]
        },{
            xtype: 'textfield',
            //fieldLabel: 'Search',
            name: 'tracking-search',
            itemId: 'tracking-search',
            width: '40%',
            //labelWidth: 50,
            emptyText: 'Scan Tracking #',            

            triggers: {
                search: {
                    weight: 1,
                    cls: Ext.baseCSSPrefix + 'form-search-trigger',
                    tooltip: 'Tracking',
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
                    c.focus(false, 10);
                },
                blur: function(c, e){
                    c.focus(false, 10);
                }
            }
        },{
            xtype: 'button',
            text: 'New',
            tooltip: "New",
            //ui: "default",            
            iconCls: "x-fa fa-plus-circle",
            handler: 'onTriggerSearch',                
            scope: this.controller
            
        },
        {
            xtype: 'button',
            text: 'Edit',
            tooltip: "Edit",
            //ui: "default",            
            iconCls: "x-fa fa-edit",
            handler: 'onActionEdit',                
            scope: this.controller
            
        },{
            xtype: 'button',
            text: 'Refresh',
            tooltip: "Refresh",
            //ui: "default",
            //reference: 'refresh',
            iconCls: "x-fa fa-sync",
            handler: 'onRefreshClick',
            scope: this.controller
        }]
    },
    */
    session: true,

    selModel: {        
        pruneRemoved: false
    },

    //disableSelection: true,
    plugins: [{
        ptype: 'gridfilters'
     }],

    bind: {
        store: '{cms}'
    },

    viewConfig: {
        loadMask: true,
        stripeRows: true,
        trackOver: true,
        preserveScrollOnRefresh: true,
        preserveScrollOnReload: true,
        deferInitialRefresh: true,
        emptyText: '<h1 style="margin: 20px">No matching results</h1>',
        getRowClass: function(a, g, f, h){
            return "custom-row-style";
        },
        listeners: {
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
        }
    },    

    listeners: {        
        select: 'onSelect',        
        //afterrender: 'onAfterGridRender',
        rowdblclick: 'onActionEdit',
        itemcontextmenu: "onItemContextMenu",
        actnew: 'onTriggerSearch',
        actedit: 'onActionEdit',
        actdelete: 'onActionDelete',
        actrefresh: 'onActionRefresh',
        actsave: 'onActionSave',
        clearall: 'onClearFilters'
    },

    initComponent: function(){
        var me = this;

        me.actNew = Ext.create('Ext.Action', {
            text: "New",
            tooltip: "New",
            ui: "default",
            //reference: 'new',
            iconCls: "x-fa fa-plus-circle",
            hidden: false,
            handler: function(item, e){
                this.fireEvent("actnew", this, item);
            },
            scope: this
        }),

        me.actEdit = Ext.create('Ext.Action', {
            text: 'Edit',
            tooltip: 'Edit',
            ui: 'default',
            //reference: 'edit',
            iconCls: 'x-fa fa-edit',
            hidden: false,
            handler: function(item, e){
                this.fireEvent("actedit", this, item);
            },
            scope: this
        }),

        me.actDelete = Ext.create('Ext.Action', {
            text: "Delete",
            tooltip: "Delete",
            ui: "default",
            //reference: 'delete',
            iconCls: "x-fa fa-minus-circle",
            hidden: false,
            //disabled: true,
            handler: function(item, e){
                this.fireEvent("actdelete", this, item);
            },
            scope: this
        }),

        me.actSave = Ext.create('Ext.Action', {
            text: "Save",
            tooltip: "Save",
            ui: "default",
            //reference: 'save',
            iconCls: "x-fa fa-save",
            hidden: false,
            handler: function(item, e){
                this.fireEvent("actsave", this, item);
            },
            scope: this
        }),

        me.actRefresh = Ext.create('Ext.Action', {
            text: "Refresh",
            tooltip: "Refresh",
            ui: "default",
            //reference: 'refresh',
            iconCls: "x-fa fa-sync",
            hidden: false,
            handler: function(item, e){
                this.fireEvent("actrefresh", this, item);
            },
            scope: this
        }),

        me.actCopy = Ext.create('Ext.Action', {
            text: 'Copy',
            tooltip: 'Copy',
            ui: 'default',
            //reference: 'edit',
            hidden: true,
            iconCls: 'x-fa fa-copy',
            handler: function(item, e){
                this.fireEvent("actcopy", this, item);
            },
            scope: this
        }),

        me.actPrint = Ext.create('Ext.Action', {
            text: 'Print',
            tooltop: 'Print ',
            ui: 'default',
            hidden: false,
            iconCls: 'x-fa fa-print',
            handler: function(item, e){
                this.fireEvent("actprint", this, item);
            },
            scope: this
        }),

        //me.dockedItems = me.buildDockedItems();        
        Ext.applyIf(me, {            
            columns: me.buildGridColumns()            
        });

        me.tbar = {
            items: [{
                xtype: 'segmentedbutton',
                name: 'scan-type',
                
                items: [{
                    text: 'Tracking #',
                    ui: 'default',
                    width: 80,
                    pressed: true
                },{
                    text: 'Order #',
                    ui: 'default',
                    width: 80
                }],

                listeners: {
                    toggle: {
                        fn: 'onToggle',
                        scope: this.controller
                    }
                }
            },{
                xtype: 'textfield',
                //fieldLabel: 'Search',
                name: 'tracking-search',
                itemId: 'tracking-search',                
                width: '40%',
                //labelWidth: 50,
                enableKeyEvents: true,
                bind: {
                    emptyText: 'Scan {scan_type}'
                },
    
                triggers: {
                    search: {
                        weight: 1,
                        cls: Ext.baseCSSPrefix + 'form-search-trigger',
                        tooltip: 'Tracking',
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
                    //keydown: 'handleKeyDown',
                    triggersearch: 'onTriggerSearch',
                    triggerclear: 'onTriggerClear',
                    afterrender: function(c) {
                        c.focus(false, 10);
                    },
                    focus: {
                        fn: 'onSearchFocus'
                    },
                    blur: {
                        fn: 'onSearchBlur',
                        scope: this.controller
                    }
                }
            },
            me.actNew, 
            me.actEdit,
            me.actDelete,
            me.actRefresh,            
            /*
            {
                xtype: 'button',
                text: 'New',
                tooltip: "New",
                //ui: "default",            
                iconCls: "x-fa fa-plus-circle",
                handler: 'onTriggerSearch',                
                scope: this.controller
                
            },
            {
                xtype: 'button',
                text: 'Edit',
                tooltip: "Edit",
                //ui: "default",            
                iconCls: "x-fa fa-edit",
                handler: 'onActionEdit',                
                scope: this.controller
                
            },{
                xtype: 'button',
                text: 'Refresh',
                tooltip: "Refresh",
                //ui: "default",
                //reference: 'refresh',
                iconCls: "x-fa fa-sync",
                handler: 'onRefreshClick',
                scope: this.controller
            }
            */
            ]
        };

        me.bbar = me.buildBottomBar();

        me.callParent(arguments);                

        //f.actEdit.setHidden(false);
        //f.actEdit.setDisabled(true);

        me.contextmenu = Ext.create("Ext.menu.Menu", {
            items: [me.actEdit, me.actDelete, me.actRefresh]
        });        
            
    },

    buildGridColumns: function(){
        return [{
            text: "Division",
            dataIndex: "division",            
            hidden: false,
            filter: {type: "string"},
            renderer: function(i, h, a){
                return i;
            }
        },
        {
            text: "C.M #",
            dataIndex: "cmno",
            locked: false,
            filter: {
                type: "number"
            },
            renderer: function(f, e, a){
                return f;
            }
        },
        {
            xtype: 'datecolumn',
            text: "C.M Date",
            dataIndex: "invoiceDate",
            format: 'Y-m-d',
            filter: {
                type: "date",
                format: 'Y-m-d',
                dateFormat: 'C'
            }
        },        
        {
            xtype: 'datecolumn',
            text: "Cancel Date",
            dataIndex: "cancelDate",
            format: 'Y-m-d',
            filter: {
                type: "date",
                format: 'Y-m-d',
                dateFormat: 'C'
            }
        }, 
        {
            text: "Status",
            dataIndex: "status",                        
            filter: {type: "string"},
            renderer: function(i, h, a){
                return i;
            }
        },   
        {
            text: "Customer",
            dataIndex: "customer",
            width: 180,
            hidden: false,
            filter: {type: "string"},
            renderer: function(i, h, a){
                return i;
            }
        },        
        {
            text: "Total",
            dataIndex: "total",
            locked: false,
            formatter: 'usMoney',
            filter: {
                type: "number"
            },
            renderer: function(f, e, a){
                return f;
            }
        },
        {
            text: "Applied Amt",
            dataIndex: "paidamt",
            locked: false,
            formatter: 'usMoney',
            filter: {
                type: "number"
            },
            renderer: function(f, e, a){
                return f;
            }
        },  
        {
            text: "Balance",
            dataIndex: "bal",
            locked: false,
            formatter: 'usMoney',
            filter: {
                type: "number"
            },
            renderer: function(f, e, a){
                return f;
            }
        },
        {
            text: "Sub Total",
            dataIndex: "subtotal",
            locked: false,
            formatter: 'usMoney',
            filter: {
                type: "number"
            },
            renderer: function(f, e, a){
                return f;
            }
        },        
        {
            text: "Misc",
            dataIndex: "misc",
            locked: false,
            formatter: 'usMoney',
            filter: {
                type: "number"
            },
            renderer: function(f, e, a){
                return f;
            }
        },  
        {
            text: "Freight",
            dataIndex: "freight",
            locked: false,
            formatter: 'usMoney',
            filter: {
                type: "number"
            },
            renderer: function(f, e, a){
                return f;
            }
        },          
        {
            text: "Discount",
            dataIndex: "discount",
            locked: false,
            formatter: 'usMoney',
            filter: {
                type: "number"
            },
            renderer: function(f, e, a){
                return f;
            }
        },  
        {
            text: "Tax 1",
            dataIndex: "tax1",
            locked: false,
            formatter: 'number("0,000.00")',
            filter: {
                type: "number"
            },
            renderer: function(f, e, a){
                return f;
            }
        },  
        {
            text: "Tax 2",
            dataIndex: "tax2",
            locked: false,
            formatter: 'number("0,000.00")',
            filter: {
                type: "number"
            },
            renderer: function(f, e, a){
                return f;
            }
        },  
        {
            text: "N41 C.M #",
            dataIndex: "n41cmno",
            locked: false,
            filter: {
                type: "number"
            },
            renderer: function(f, e, a){
                return f;
            }
        },
        {
            text: "S.O #",
            dataIndex: "orderNO",
            locked: false,
            filter: {
                type: "number"
            },
            renderer: function(f, e, a){
                return f;
            }
        }, 
        {
            text: "Term",
            dataIndex: "term",            
            hidden: false,
            filter: {type: "string"},
            renderer: function(i, h, a){
                return i;
            }
        },
        {
            text: "Store",
            dataIndex: "shipTo",
            width: 180,            
            filter: {type: "string"},
            renderer: function(i, h, a){
                return i;
            }
        },
        {
            text: "Billto",
            dataIndex: "billTo",
            width: 180,            
            filter: {type: "string"},
            renderer: function(i, h, a){
                return i;
            }
        },
        {
            text: "Ship Via",
            dataIndex: "shipvia",
            locked: false,
            filter: {
                type: "string"
            },
            renderer: function(f, e, a){
                return f;
            }
        },        
        {
            text: "Factor",
            dataIndex: "factor",
            locked: false,
            filter: {
                type: "string"
            },
            renderer: function(f, e, a){
                return f;
            }
        },
        {
            text: "SO Type",
            dataIndex: "orderType",
            locked: false,
            filter: {
                type: "string"
            },
            renderer: function(f, e, a){
                return f;
            }
        },  
        {
            text: "Cust. PO #",
            dataIndex: "customerpono",
            width: 200,
            locked: false,
            filter: {
                type: "string"
            },
            renderer: function(f, e, a){
                return f;
            }
        },  
        {
            text: "BOL #",
            dataIndex: "bol",
            locked: false,
            width: 140,
            filter: {
                type: "string"
            },
            renderer: function(f, e, a){
                return f;
            }
        }, 
        /*
        {
            text: "Sales R1",
            dataIndex: "salesrep1",
            locked: false,
            filter: {
                type: "string"
            },
            renderer: function(f, e, a){
                return f;
            }
        },
        {
            text: "Com. R1",
            dataIndex: "comrate1",
            width: 80,
            locked: false,
            formatter: 'number("0,000.00")',
            filter: {
                type: "number"
            },
            renderer: function(f, e, a){
                return f;
            }
        },  
        
        {
            text: "1st Pick #",
            dataIndex: "pickno",
            locked: false,
            filter: {
                type: "number"
            },
            renderer: function(f, e, a){
                return f;
            }
        },  
        {
            text: "STS",
            dataIndex: "sts",
            locked: false,
            filter: {
                type: "string"
            },
            renderer: function(f, e, a){
                return f;
            }
        },
        {
            text: "DC",
            dataIndex: "dc",
            locked: false,
            filter: {
                type: "string"
            },
            renderer: function(f, e, a){
                return f;
            }
        },                        
        {
            text: "Pay Discount",
            dataIndex: "pay_discount",
            locked: false,
            formatter: 'usMoney',
            filter: {
                type: "number"
            },
            renderer: function(f, e, a){
                return f;
            }
        },  
        {
            text: "Pay Writeoff",
            dataIndex: "pay_writeoff",
            locked: false,
            formatter: 'usMoney',
            filter: {
                type: "number"
            },
            renderer: function(f, e, a){
                return f;
            }
        },  
        
        {
            text: "Fact. Batch #",
            dataIndex: "factor_batchno",
            locked: false,
            filter: {
                type: "number"
            },
            renderer: function(f, e, a){
                return f;
            }
        },  
        */
        {
            text: "Payment Method",
            dataIndex: "paymentcode",
            width: 140,
            locked: false,
            filter: {
                type: "number"
            },
            renderer: function(f, e, a){
                return f;
            }
        },  
        {
            text: "Memo",
            dataIndex: "memo",
            width: 240,
            hidden: false,
            filter: {type: "string"},
            renderer: function(i, h, a){
                return i;
            }
        },
        {
            text: "Create User",
            dataIndex: "CreateUser",
            width: 140,
            hidden: false,
            filter: {type: "string"},
            renderer: function(i, h, a){
                return i;
            }
        },
        {
            xtype: 'datecolumn',
            text: "Create Time",
            dataIndex: "CreateTime",
            format: 'Y-m-d',
            filter: {
                type: "date",
                format: 'Y-m-d',
                dateFormat: 'C'
            }
        }];
    },

    buildBottomBar: function(){
        var b = Ext.create("widget.combo", {
            name: "perpage",
            //reference: 'pageSizer',
            width: 76,
            store: new Ext.data.ArrayStore({
                fields: ["id"],
                data: [["15"], ["25"], ["50"], ["100"], ["300"], ["500"]]
            }),
            //value: "50",
            displayField: "id",
            valueField: "id",
            editable: false,
            forceSelection: true,
            matchFieldWidth: true,
            queryMode: "local"
            //triggerAction: "all",
        });

        b.on('afterrender', function(c, e){
            var store = this.getViewModel().getStore("cms");
            c.setValue(store.getPageSize());
        }, this);

        b.on("select", function(e, a){
            var store = this.getViewModel().getStore("cms");
            store.setPageSize(e.getValue());
            store.load();            
        }, this);

        return {
            xtype: "pagingtoolbar",
            //itemId: "pagingtb",
            bind: {
                store: "{cms}"
            },
            //dock: "bottom",
            //displayInfo: true,
            items: [
                "-", 
                b, 
                "Per Page", 
                '->',
                {
                    xtype: 'statusbar',
                    reference: 'statusbar',
                    //defaultText: 'Ready To Scan',
                    //defaultIconCls: 'x-status-valid',

                    text: 'Ready To Scan',
                    iconCls: 'x-status-valid' 
                }
            ]
        };
    }
});