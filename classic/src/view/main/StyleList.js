Ext.define('CM.view.main.StyleList',{

    extend: 'Ext.window.Window',

    requires: [
        'CM.view.main.StyleListController',
        'CM.view.main.StyleListModel'
    ],

    alias: 'widget.main-stylelist',

    controller: "main-stylelist",
    viewModel: {
        type: "main-stylelist"        
    },

    layout: {
        type: 'fit'
    },
    
    /*
    header: {
        title: 'Style List From Sold Invoice {name}',
        iconCls: 'x-fa fa-code',
        titlePosition: 0,
        titleAlign: 'left'
    },    
    */
    bind: {
        title: 'Style List From Sold Invoice {name}'
    },
    
    width: 400,
    maximized: true,
    //maximizable: true,

    tools: [{
        type: 'pin'
    }],        
   
    initComponent: function() {
        var me = this,
            vm = me.getViewModel();                            

        me.dockedItems = [{
            xtype: 'toolbar',
            dock: 'top',
            items: [
            {
                xtype: 'combo',
                name: 'category', 
                fieldLabel: '',
                labelWidth: 50,
                hideLabel: true,
                valueField: "value",
                displayField: "label",
                value: "Invoice #",
                editable: false,
                //reference: "filterSelection",
                store: ['Invoice #', 'Customer Name'],
                bind: {
                    
                },
                queryMode: 'local',
                listeners: {                    
                    change: {
                        fn: "onCategoryChange",
                        scope: this.controller
                    }                    
                }
            },                      
            {
                xtype: 'button',
                text: 'Reset',
                action: 'reset',
                iconCls: 'x-fa fa-redo',
                handler: function(btn) {
                    me.fireEvent('resetclick', btn, me);
                }
            },                                           
            {
                xtype: 'button',
                text: 'Add',
                action: 'add',
                iconCls: 'x-fa fa-plus-circle',
                handler: function(btn) {
                    me.fireEvent('actadd', btn, me);
                }
            },            
            {
                xtype: 'button',
                text: 'Close',
                action: 'close',
                iconCls: 'x-far fa-times-circle',
                handler: function(btn) {
                    me.close();
                }
            }]
        }],

        Ext.applyIf(me, {            
            items: [{
                xtype: "grid",
                reference: "invoiceItemsGrid",
                scrollable: true,
                
                //height: 360,                    
                style: {
                    //borderTop: '1px solid #cfcfcf',
                    //borderBottom: '1px solid #cfcfcf'
                },  

                bind: {
                    store: "{soldinvoiceitems}"
                },

                columns: [{
                    header: "UPC",
                    dataIndex: "upcno",
                    width: 140,                            
                    renderer: function(f, e, a){
                        return f;
                    }
                },{
                    header: "Invoice #",
                    dataIndex: "invoiceNO",
                    width: 140,                            
                    renderer: function(f, e, a){
                        return f;
                    }
                },{
                    header: "Line #",
                    dataIndex: "line",
                    
                    renderer: function(f, e, a){
                        return f;
                    }
                },{
                    header: "Style",
                    dataIndex: "style",
                    width: 140,
                    /*
                    locked: false,
                    filter: {
                        operator: 'st',
                        type: "string"
                    },
                    */
                    renderer: function(f, e, a){
                        return f;
                    }
                },
                {
                    header: "Color",
                    dataIndex: "color",
                    width: 140,                        
                    renderer: function(f, e, a){
                        return f;
                    }
                },
                {
                    header: "Description",
                    dataIndex: "descript",
                    width: 320,          
                    renderer: function(f, e, a){
                        return f;
                    }
                },            
                {
                    header: "Size",
                    dataIndex: "size",
                    width: 140,                                    
                    renderer: function(f, e, a){
                        return f;
                    }
                },                                                            
                {
                    header: "Unit Qty",
                    dataIndex: "unit_qty",                
                                          
                    renderer: function(f, e, a){
                        return f;
                    }
                },
                {
                    header: "Price",
                    dataIndex: "price",                
                    
                    renderer: function(f, e, a){
                        return f;
                    }
                },
                {
                    header: "Ext. Price",
                    dataIndex: "unitPrice",                                        
                    renderer: function(f, e, a){
                        return f;
                    }
                },
                {
                    header: "SO #",
                    dataIndex: "sono",
                    width: 140,                        
                    renderer: function(f, e, a){
                        return f;
                    }
                },
                {
                    header: "SHIP #",
                    dataIndex: "sosno",
                    width: 140,                       
                    renderer: function(f, e, a){
                        return f;
                    }
                },
                {
                    header: "SOD ID #",
                    dataIndex: "sodid",
                    width: 140,                        
                    renderer: function(f, e, a){
                        return f;
                    }
                }],  
            
                cls: "invoice-items-grid",                    
                //stateId: "invoice-items-grid",
                //stateEvents: ["columnmove","columnresize","columnshow","columnhide"],
                //loadMask: true,
                //columnLines: true,                    

                selModel: {
                    type: 'checkboxmodel',
                    mode: 'MULTI',
                    checkOnly: false,
                    enableKeyNav: true,
                    pruneRemoved: false
                },
                
                viewConfig: {
                    //loadingHeight: 400,
                    stripeRows: true,
                    trackOver: true,
                    preserveScrollOnRefresh:true,
                    //deferInitialRefresh:true,
                    //trailingBufferZone: 20,
                    //leadingBufferZone: 40,

                    emptyText: '<h1 style="margin:20px">No matching results</h1>'
                    
                },                    

                //bbar: me.buildBottomBar(),

                listeners: {
                    render: {
                        fn: 'onRender'
                    },    
                    itemmousedown: {
                        fn: function(c, rec, item, idx, evt) {
                            console.log('mousedown', c, item);
                        }
                    },                 
                    itemcontextmenu: {
                        //fn: 'onItemContextMenu'
                        fn: function(c, rec, item, idx, evt) {
                            console.log(c, rec, item, evt);
                            evt.stopEvent();
                            c.grid.contextmenu.showAt(evt.getXY());
                        }
                    },
                    selectionChange: {
                        //fn: 'onPublishSelect',
                        //scope: this.controller
                    }
                }
            }]                    
        });

        me.buttons = [{
            text: 'Add',           
            handler: function(btn){
                me.fireEvent('actadd', btn, me);
            }      
        },
        {
            text: 'Close',
            handler: function(btn){
                me.close();
            }
        }],

        me.callParent(arguments);        

    }

    /*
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
            var store = this.getViewModel().getStore("templatestyles");
            c.setValue(store.getPageSize());
        }, this);

        b.on("select", function(e, a){
            var store = this.getViewModel().getStore("templatestyles");
            store.setPageSize(e.getValue());
            store.load();
            //console.log("combo select", f)
        }, this);

        return {
            xtype: "pagingtoolbar",
            //itemId: "pagingtb",
            bind: {
                store: "{templatestyles}"
            },
            //dock: "bottom",
            //displayInfo: true,
            items: ["-", b, "Per Page"]
        };
    } 
    */ 
})
