Ext.define('CM.view.main.FormController', {
    extend: 'Ext.app.ViewController',
    
    alias: 'controller.mainform',

    listen: {
        component: {
            'window': {
                close: function(w){
                    var me = this,
                        mw = me.getView().up('mainwindow');

                    mw.unmask();
                }
            }
        }
    },
    
    init: function() {
        console.log('init', this.getViewModel());
    },                

    calculateSum: function(store) {
        var me = this,
            vm = me.getViewModel(),
            cm_rec = vm.get('theCM'),
            misc = 0,
            subTotal = 0,
            total = 0;
        
        
        store.each(function(rec){            
            subTotal = subTotal + rec.get('extPrice');
        });

        cm_rec.set('subtotal', subTotal);

        if(cm_rec.get('customer') == "MACYS MARKETPLACE") {
            misc = subTotal * -0.18;
            cm_rec.set('misc', misc);
        }

        if(cm_rec.get('customer') == "BLOOMINGDALES MP") {
            misc = subTotal * -0.22;
            cm_rec.set('misc', misc);
        }

        total = subTotal + cm_rec.get('discount') + cm_rec.get('misc') + cm_rec.get('freight');
        cm_rec.set('total', total);        

    },
    
    onCloseClick: function(b, c){
        var me = this,        
            view = me.getView();
        
        view.up('window').destroy();
    },
    
    handleSpecialKey: function(f, e) {
        console.log('Form textfield');
        if(e.getKey() === e.ENTER) {
            var task = new Ext.util.DelayedTask(function(){
                f.fireEvent('triggersearch', f);
            });
            task.delay(10);
        }
    },
    
    /**     
     * @param f Ext.form.field.Text
     * @param c {Object}
     **/    
    onTriggerSearch: function(f){        
        var me = this,
            view = me.getView(),
            vm = view.getViewModel(),
            //list = view.up('mainlist'),
            //form = view.down('mainform'),            
            upc = view.down('textfield[name=upc-search]'),
            upcno = upc.getValue(),
            grid = view.down('grid'),
            store = grid.getStore(),
            invData = vm.get('theInvoice'),
            cmHeader = vm.get('theCM');

        upc.setValue('');        

        console.log('onTriggerSearch');

        var market = ['MACYS MARKETPLACE', 'BLOOMINGDALES MP'];
        var model = market.includes(cmHeader.get('customer')) ? 'CM.model.cm.Detail' : 'CM.model.n41.CMDetail';

        if(invData.invoiceitems){
            var found_index = -1,
                found_rec = null,
                //upc_exist = false,
                upc_item = null;

            invData.invoiceitems.every(function(item, idx){
                
                if(upcno == item.upcno) {    
                    upc_item = item;
                    console.log('UPC FOUND', upc_item);
                    return false;
                }
                
            });

            if(upc_item){
                found_index = store.findBy(function(rec){
                    return rec.get('style') == upc_item.style && rec.get('color') == upc_item.color;
                });
    
                if(found_index == -1) {
                    var newRec = Ext.create(model, {
                        Intlcurrency: "",
                        Intlextprice: 0,
                        Intlprice: 0,
                        //avgcost: null,
                        //bundle: null,
                        bundlePerBox: 0,
                        cmno: cmHeader.get('id'),
                        //cmreason: null,
                        color: upc_item.color,
                        comrate1: 0,
                        comrate2: 0,
                        //damagereason: null,
                        //deletedInvoiceNo: null,
                        descript: upc_item.descript,
                        extPrice: upc_item.extPrice * -1,                        
                        invoiceNO: upc_item.invoiceNo,
                        line: upc_item.line,
                        memo: "",
                        //numOfBundle: null,
                        //numbox: null,
                        //ohs: 273,
                        //pcsPerBox: null,
                        pcsPerBundle: 0,
                        price: upc_item.price,
                        price5: upc_item.price5,
                        //radid: null,
                        //rano: null,
                        salesrep1: upc_item.salesrep1,
                        salesrep2: upc_item.salesrep2,
                        size1: upc_item.size1,
                        size2: upc_item.size2,
                        size3: upc_item.size3,
                        size4: upc_item.size4,
                        size5: upc_item.size5,
                        size6: upc_item.size6,
                        size7: upc_item.size7,
                        size8: upc_item.size8,
                        size9: upc_item.size9,
                        size10: upc_item.size10,
                        size11: upc_item.size11,
                        size12: upc_item.size12,
                        size13: upc_item.size13,
                        size14: upc_item.size14,
                        size15: upc_item.size15,
                        sodid: upc_item.sodid,
                        sold_invoiceno: cmHeader.get('sold_invoiceno'),
                        sono: upc_item.sono,
                        sosno: upc_item.sosno,
                        style: upc_item.style,
                        style_price: upc_item.style_price,
                        //taxRate: null,
                        //taxable: null,
                        totalUnit: upc_item.qty * -1,
                        //totalbun: null,
                        /*
                        unit1: item.unit1 * -1,
                        unit2: item.unit2 * -1,
                        unit3: item.unit3 * -1,
                        unit4: item.unit4 * -1,
                        unit5: item.unit5 * -1,
                        unit6: item.unit6 * -1,
                        unit7: item.unit7 * -1,
                        unit8: item.unit8 * -1,
                        unit9: item.unit9 * -1,
                        unit10: item.unit10 * -1,
                        unit11: item.unit11 * -1,
                        unit12: item.unit12 * -1,
                        unit13: item.unit13 * -1,
                        unit14: item.unit14 * -1,
                        unit15: item.unit15 * -1,                        
                        */
                        upcno: upc_item.upcno,
                        userName: null,
                        userTime: null,
                        warehouse: market.includes(cmHeader.get('customer')) ? 'WH' : upc_item.warehouse
                    });                                        
                          
                    //newRec.set(item.unit, item[item.unit] * -1);                    
                    newRec.set(upc_item.unit, upc_item.qty * -1);
                    
                    store.add(newRec);
                }
                else {
                    found_rec = store.getAt(found_index);
                    
                    if(found_rec != null) {
                        
                        //found_rec.set(item.unit, found_rec.get(item.unit) + (item[item.unit] * -1));
                        found_rec.set(upc_item.unit, found_rec.get(upc_item.unit) + (upc_item.qty * -1));
                        /*
                        found_rec.set({
                            unit1: found_rec.get('unit1') + (item.unit1 * -1),
                            unit2: found_rec.get('unit2') + (item.unit2 * -1),
                            unit3: found_rec.get('unit3') + (item.unit3 * -1),
                            unit4: found_rec.get('unit4') + (item.unit4 * -1),
                            unit5: found_rec.get('unit5') + (item.unit5 * -1),
                            unit6: found_rec.get('unit6') + (item.unit6 * -1),
                            unit7: found_rec.get('unit7') + (item.unit7 * -1),
                            unit8: found_rec.get('unit8') + (item.unit8 * -1),
                            unit9: found_rec.get('unit9') + (item.unit9 * -1),
                            unit10: found_rec.get('unit10') + (item.unit10 * -1),
                            unit11: found_rec.get('unit11') + (item.unit11 * -1),
                            unit12: found_rec.get('unit12') + (item.unit12 * -1),
                            unit13: found_rec.get('unit13') + (item.unit13 * -1),
                            unit14: found_rec.get('unit14') + (item.unit14 * -1),
                            unit15: found_rec.get('unit15') + (item.unit15 * -1)                                
                        });
                        */
                        found_rec.set('totalUnit', found_rec.get('unit1') + found_rec.get('unit2') + found_rec.get('unit3') + found_rec.get('unit4') + found_rec.get('unit5') + found_rec.get('unit6') + 
                            found_rec.get('unit7') + found_rec.get('unit8') + found_rec.get('unit9') + found_rec.get('unit10') + found_rec.get('unit11') + found_rec.get('unit12') + found_rec.get('unit13') + found_rec.get('unit14') + found_rec.get('unit15')); 
    
                        found_rec.set('extPrice', found_rec.get('totalUnit') * found_rec.get('price'));       
                    }
    
                    //console.log('upc check', item, found_rec);
                }
                
                //console.log('Grid', grid, newRec);
                me.calculateSum(store);
            }
            else {
                Ext.Msg.show({
                    title:'Warning!',
                    message: 'There is no matching style exist on the Return. Do you still want to add this?',
                    buttons: Ext.Msg.YESNO,
                    icon: Ext.Msg.QUESTION,
                    fn: function(btn) {
                        if (btn === 'yes') {
                            
                            Ext.Ajax.request({
                                url : '/WebApp/api/Invoices/' + cmHeader.get('sold_invoiceno') + '/UPC/' + upcno,
                                method : 'GET',
                                
                                //disableCaching : true,
                                success : function(response, options) {
                    
                                    var results = JSON.parse(response.responseText),
                                        upc_item = results.data;

                                    console.log('SUCCESS', results.data);

                                    var newRec = Ext.create(model, {
                                        Intlcurrency: "",
                                        Intlextprice: 0,
                                        Intlprice: 0,
                                        //avgcost: null,
                                        //bundle: null,
                                        bundlePerBox: 0,
                                        cmno: cmHeader.get('id'),
                                        //cmreason: null,
                                        style: upc_item.style,
                                        color: upc_item.color,
                                        descript: upc_item.descript,

                                        comrate1: 0,
                                        comrate2: 0,
                                        //damagereason: null,
                                        //deletedInvoiceNo: null,                                        
                                        //extPrice: upc_item.extPrice * -1,                        
                                        invoiceNO: upc_item.invoiceNo,
                                        line: upc_item.line,
                                        memo: "",
                                        //numOfBundle: null,
                                        //numbox: null,
                                        //ohs: 273,
                                        //pcsPerBox: null,
                                        pcsPerBundle: 0,
                                        price: upc_item.price,                                        
                                        //radid: null,
                                        //rano: null,
                                        salesrep1: upc_item.salesrep1,
                                        salesrep2: upc_item.salesrep2,
                                        size1: upc_item.size1,
                                        size2: upc_item.size2,
                                        size3: upc_item.size3,
                                        size4: upc_item.size4,
                                        size5: upc_item.size5,
                                        size6: upc_item.size6,
                                        size7: upc_item.size7,
                                        size8: upc_item.size8,
                                        size9: upc_item.size9,
                                        size10: upc_item.size10,
                                        size11: upc_item.size11,
                                        size12: upc_item.size12,
                                        size13: upc_item.size13,
                                        size14: upc_item.size14,
                                        size15: upc_item.size15,
                                        //sodid: upc_item.sodid,
                                        sold_invoiceno: cmHeader.get('sold_invoiceno'),
                                        sono: upc_item.sono,
                                        sosno: upc_item.sosno,                                        
                                        style_price: upc_item.style_price,
                                        //taxRate: null,
                                        //taxable: null,
                                        //totalUnit: upc_item.totalUnit,
                                        //totalbun: null,                                        
                                        upcno: upc_item.upc,
                                        userName: null,
                                        userTime: null,
                                        warehouse: market.includes(cmHeader.get('customer')) ? 'WH' : upc_item.warehouse
                                    });   
                    
                                    newRec.set(upc_item.unit, -1);
                                    newRec.set('extPrice', upc_item.price * -1);
                                    newRec.set('totalUnit', -1);

                                    store.add(newRec);
                                },
                                failure : function() {
                                    console.log('failed! - restoreState');
                                    
                                },
                                scope : this
                            });                            
                        }
                    }
                });
            }
            
            //grid.getSelectionModel().select(0, true); 
            
            var columns = grid.getColumns();
            Ext.each(columns, function(col, idx){                        
            
                if(idx > 4 && idx < 16) {
                    //index = idx - 4;  
                    //col.setText('');             
                }                        
            });
        }                        
    },
    
    onTriggerClear: function(f, c){
        //console.log(f, c);
        f.getTrigger('clear').hide();
        f.setValue('');
    },        

    onRefreshGridItems: function(b, c) {
        var me = this,
            view = me.getView(),
            grid = view.down('grid'),
            upc = view.down('textfield[name=upc-search]');

        grid.getStore().reload();

        ///upc.focus();
    },

    onRemoveGridSelectedItem: function(b, c) {
        var me = this,
            form = me.getView(),
            upc = form.down('textfield[name=upc-search]');

        console.log('onRemoveGrid', b, c);
        Ext.Msg.show({
            title:'Warning!',
            message: 'Are you sure you want to delete this?',
            buttons: Ext.Msg.OKCANCEL,
            icon: Ext.Msg.QUESTION,
            fn: function(btn) {
                if (btn === 'ok') {
                    //grid.getStore().remove(rec);
                    var grid = me.getView().down('grid'),                        
                        store = grid.getStore(),
                        rec = grid.getSelection()[0];

                    //me.calculateOnRemove(rec);                    
                    rec.drop();                    

                    me.calculateSum(store);                    
                }

                upc.focus();
            }
        });
    },        

    /**
     * 
     * @param {Ext.view.View} c 
     * @param {Ext.data.Model} rec 
     * @param {HTMLElement} item 
     * @param {Ext.event.Event} evt 
     * @param {Number} idx
     */
    onItemContextMenu: function(c, rec, item, idx, evt, ) {
        evt.stopEvent();        
        c.grid.contextmenu.showAt(evt.getXY());
    },

    onBillToBeforeLoad: function(s) {
        var me = this,
            vm = me.getViewModel(),
            cmrec = vm.get('theCM'),
            combo = me.getView().down('combo[name="customer"]');            
        
        console.log('onBillToBeforeLoad', cmrec, combo.getValue());
        Ext.apply(s.getProxy().extraParams, {                        
            type: combo.getValue()
        });
    },
    
    onBillToChanged: function(c, nv, ov){
        console.log('onBillToChanged', nv, ov);
        var me = this,
            vm = me.getViewModel(),
            //custCb = c.previousSibling('combo'),
            cmrec = vm.get('theCM'),
            cmp = me.getView().down('component[name="customerAddress"]');

        //CM.model.BillTo.getProxy().setUrl('/WebApp/api/Billtos/' + nv);
        
        if(nv != null) {
            CM.model.BillTo.load(cmrec.get('billTo'), {
                params: {
                    customer: nv,
                },
                success: function(rec, op){
                    vm.set('theBillTo', rec);                
                }
            });
        }     
        else {
            cmp.setData(null);
        }  
        
        //c.setDisabled(nv == null); 
        
    },

    onShipToBeforeLoad: function(s) {
        var me = this,
            vm = me.getViewModel(),
            cmrec = vm.get('theCM'),
            combo = me.getView().down('combo[name="customer"]');            
        
        console.log('onShipToBeforeLoad', cmrec, combo.getValue());
        Ext.apply(s.getProxy().extraParams, {                        
            type: combo.getValue()
        });
    },
    
    onShipToChanged: function(c, nv, ov){
        console.log('onShipToChanged', nv, ov);
        var me = this,
            vm = me.getViewModel(),
            custCb = c.previousSibling('combo'),
            cmp = me.getView().down('component[name="storeAddress"]');

        //CM.model.Store.getProxy().setUrl('/WebApp/api/Stores/' + custCb.getValue());
        
        if(nv != null) {
            
            CM.model.Store.load(nv, {
                params: {
                    customer: custCb.getValue(),
                },
                success: function(rec, op){
                    vm.set('theStore', rec);                
                }
            });            

            /*
            Ext.Ajax.request({
                url : '/WebApp/api/Stores/' + custCb.getValue(),
                method : 'GET',
                params : {
                    code : nv
                },
                //disableCaching : true,
                success : function(response, options) {
    
                    var results = JSON.parse(response.responseText);
                    //console.log(results.data, August.model.Store.loadData(results.data));
                    vm.set('theStore', CM.model.Store.loadData(results.data));  
                    
                },
                failure : function() {
                    console.log('failed! - restoreState', arguments);
                    
                },
                scope : this
            });
            */
        }     
        else {
            cmp.setData(null);
        }  
        
        //c.setDisabled(nv == null); 
        
    },

    onGridRender: function(g) {
        var me = this,
            view = me.getView();

        g.contextmenu = Ext.create("Ext.menu.Menu", {
            items: [{
                text: 'Edit',
                iconCls: 'x-fa fa-edit',
                tooltip: 'Edit Item',
                handler: function(b, e) {
                    view.fireEvent('itemedit', b, g);
                }
            },{
                text: 'Remove',
                iconCls: 'x-fa fa-minus-circle',
                tooltip: 'Remove Item',
                handler: function(b, e) {
                    view.fireEvent('itemremove', b, g);
                }
            },{
                text: 'Refresh',
                iconCls: 'x-fa fa-sync',
                tooltip: 'Refresh',
                handler: function(b, e) {
                    view.fireEvent('itemreload', b, g);    
                }
            }]
        });
    },

    onRowEditing: function(editor, context, e) {
        
        var grid = context["grid"],
            store = grid.getStore(),
            rec = context["record"];

        console.log('onRowEditing', rec);
        
        rec.set('totalUnit', rec.get('unit1') + rec.get('unit2') + rec.get('unit3') + rec.get('unit4') + rec.get('unit5') + rec.get('unit6') + 
            rec.get('unit7') + rec.get('unit8') + rec.get('unit9') + rec.get('unit10') + rec.get('unit11') + rec.get('unit12') + rec.get('unit13')); 

        rec.set('extPrice', rec.get('totalUnit') * rec.get('price'));        
        
        this.calculateSum(store);
    },

    onSelectionChanged: function(sm, selected, e) {
        var me = this,
            form = me.getView(),
            grid = form.lookupReference('cm-grid'),
            columns = grid.getColumns(),
            rec = selected[0];

        if(rec != null){
            var index = 0;
            Ext.each(columns, function(col, idx){                        
                
                if(idx > 4 && idx < 16) {
                    index = idx - 4;  
                    col.setText(rec.get('size'+index));             
                }                        
            });
        }
    },

    calculateOnRemove: function(rec) {
        var me = this,
            vm = me.getViewModel(),
            cm_rec = vm.get('theCM'),
            misc = 0,
            subTotal = cm_rec.get('subtotal'),
            total = cm_rec.get('total');

        console.log('calculateOnRemove', cm_rec, rec);

        subTotal = subTotal + (rec.get('extPrice') * -1);
        cm_rec.set('subtotal', subTotal);

        if(cm_rec.get('customer') == "MACYS MARKETPLACE") {
            misc = subTotal * -0.18;
            //cm_rec.set('misc', misc);
        }
        
        total = subTotal + cm_rec.get('discount') + cm_rec.get('misc') + cm_rec.get('freight');
        cm_rec.set('total', total);
    },

    onOpenInvoiceListClick: function(b, e){
        var me = this,            
            vm = me.getViewModel(),            
            form = me.getView(),
            mw = form.up('window'),
            grid = form.down('grid'),
            sold_rec = vm.get('theInvoice'),
            cm_rec = vm.get('theCM'),
            billto = vm.get('theBillTo');                  
                                                          
        me.win2 = form.add({
            xtype: 'main-stylelist'
        });
        
        me.win2.show('', function(){
            var wvm = me.win2.getViewModel(),
                winGrid = me.win2.down('grid'),
                gridStore = winGrid.getStore();                                                
            
            /*
            var form = me.win.down('mainform'),
                fvm = form.getViewModel(),                               
                upc = me.win.down('textfield[name=upc-search]');
                    
            track.setValue('');
            track.disable(true);            
            upc.focus();
            */                    

            wvm.set('invoiceno', sold_rec != null ? sold_rec.invoiceno : cm_rec.get('sold_invoiceno'));
            wvm.set('customer', billto.get('customer'));
            wvm.set('name', billto.get('name'));

            console.log('onOpen', sold_rec, cm_rec, wvm);        

            var market = ['MACYS MARKETPLACE', 'BLOOMINGDALES MP'];
            var model = market.includes(wvm.get('customer')) ? 'CM.model.cm.Detail' : 'CM.model.n41.CMDetail';

            me.win2.on('actsearch', function(b,c) {                
                
                grid.setLoading(true);

                recs.each(function(rec, idx){

                    var newRec = Ext.create(model, {                                                        
                        Intlcurrency: "",
                        Intlextprice: 0,
                        Intlprice: 0,
                        //avgcost: null,
                        //bundle: null,
                        bundlePerBox: 0,
                        cmno: rec.get('cmno'),
                        //cmreason: null,
                        color: rec.get('color'),
                        comrate1: 0,
                        comrate2: 0,
                        //damagereason: null,
                        //deletedInvoiceNo: null,
                        //descript: rec.get('descript'),
                        extPrice: rec.get('extPrice') * -1,                        
                        invoiceNO: rec.get('invoiceNo'),
                        line: rec.get('line'),
                        memo: "",
                        //numOfBundle: null,
                        //numbox: null,
                        //ohs: 273,
                        //pcsPerBox: null,
                        pcsPerBundle: 0,
                        price: rec.get('price'),
                        price5: rec.get('price5'),
                        //radid: null,
                        //rano: null,
                        salesrep1: rec.get('salesrep1'),
                        salesrep2: rec.get('salesrep2'),
                        size1: rec.get('size1'),
                        size2: rec.get('size2'),
                        size3: rec.get('size3'),
                        size4: rec.get('size4'),
                        size5: rec.get('size5'),
                        size6: rec.get('size6'),
                        size7: rec.get('size7'),
                        size8: rec.get('size8'),
                        size9: rec.get('size9'),
                        size10: rec.get('size10'),
                        size11: rec.get('size11'),
                        size12: rec.get('size12'),
                        size13: rec.get('size13'),
                        size14: rec.get('size14'),
                        size15: rec.get('size15'),
                        sodid: rec.get('sodid'),
                        sold_invoiceno: rec.get('sold_invoiceno'),
                        sono: rec.get('sono'),
                        sosno: rec.get('sosno'),
                        style: rec.get('style'),
                        style_price: rec.get('style_price'),
                        //taxRate: null,
                        //taxable: null,
                        totalUnit: rec.get('totalUnit') * -1,
                        //totalbun: null,
                        unit1: rec.get('unit1') * -1,
                        unit2: rec.get('unit2') * -1,
                        unit3: rec.get('unit3') * -1,
                        unit4: rec.get('unit4') * -1,
                        unit5: rec.get('unit5') * -1,
                        unit6: rec.get('unit6') * -1,
                        unit7: rec.get('unit7') * -1,
                        unit8: rec.get('unit8') * -1,
                        unit9: rec.get('unit9') * -1,
                        unit10: rec.get('unit10') * -1,
                        unit11: rec.get('unit11') * -1,
                        unit12: rec.get('unit12') * -1,
                        unit13: rec.get('unit13') * -1,
                        unit14: rec.get('unit14') * -1,
                        unit15: rec.get('unit15') * -1,                        
                        upcno: rec.get('upcno'),
                        userName: null,
                        userTime: null,
                        warehouse: market.includes(wvm.get('customer')) ? 'WH' : rec.get('warehouse')
                    });                                    

                    store.add(newRec);
                    //grid.getSelectionModel().select(0, true);
                    //subTotal = subTotal + (rec.get('extPrice') * -1);
                });        
                
                me.calculateSum(store);
                /*
                cm_rec.set('subtotal', subTotal);

                misc = subTotal * -0.18;
                cm_rec.set('misc', misc);
                
                total = subTotal + cm_rec.get('discount') + cm_rec.get('misc') + cm_rec.get('freight');
                cm_rec.set('total', total);

                //override = grid.getPlugin('rowExpander');                
                //override.expandAll();          
                console.log('TT', cm_rec.get('subtotal'), cm_rec.get('total'), subTotal, total);          
                */
                grid.setLoading(false);
                //me.win.close();

            }, me);

            me.win2.on('actadd', function(b,c) {
                var store = grid.getStore(), //grid.getStore('transferdetails')
                    recs = winGrid.getSelectionModel().selected,
                    //misc = 0,
                    subTotal = cm_rec.get('subtotal'),
                    total = cm_rec.get('total');
                
                grid.setLoading(true);

                var found_index = -1,
                    found_rec = null;                

                recs.each(function(rec, idx){                    

                    found_index = store.findBy(function(r){
                        console.log('r', r, rec);
                        return r.get('style') == rec.get('style').trim() && r.get('color') == rec.get('color').trim();
                    });
    
                    console.log('actadd', rec, found_index);

                    if(found_index == -1) {

                        var newRec = Ext.create(model, {                                                        
                            Intlcurrency: "",
                            Intlextprice: 0,
                            Intlprice: 0,
                            //avgcost: null,
                            //bundle: null,
                            bundlePerBox: 0,
                            cmno: rec.get('cmno'),
                            //cmreason: null,
                            color: rec.get('color'),
                            comrate1: 0,
                            comrate2: 0,
                            //damagereason: null,
                            //deletedInvoiceNo: null,
                            //descript: rec.get('descript'),
                            extPrice: rec.get('extPrice') * -1,                        
                            invoiceNO: rec.get('invoiceNo'),
                            line: rec.get('line'),
                            memo: "",
                            //numOfBundle: null,
                            //numbox: null,
                            //ohs: 273,
                            //pcsPerBox: null,
                            pcsPerBundle: 0,
                            price: rec.get('price'),
                            price5: rec.get('price5'),
                            //radid: null,
                            //rano: null,
                            salesrep1: rec.get('salesrep1'),
                            salesrep2: rec.get('salesrep2'),
                            size1: rec.get('size1'),
                            size2: rec.get('size2'),
                            size3: rec.get('size3'),
                            size4: rec.get('size4'),
                            size5: rec.get('size5'),
                            size6: rec.get('size6'),
                            size7: rec.get('size7'),
                            size8: rec.get('size8'),
                            size9: rec.get('size9'),
                            size10: rec.get('size10'),
                            size11: rec.get('size11'),
                            size12: rec.get('size12'),
                            size13: rec.get('size13'),
                            size14: rec.get('size14'),
                            size15: rec.get('size15'),
                            sodid: rec.get('sodid'),
                            sold_invoiceno: rec.get('sold_invoiceno'),
                            sono: rec.get('sono'),
                            sosno: rec.get('sosno'),
                            style: rec.get('style'),
                            style_price: rec.get('style_price'),
                            //taxRate: null,
                            //taxable: null,
                            totalUnit: rec.get('totalUnit') * -1,
                            //totalbun: null,
                            unit1: rec.get('unit1') * -1,
                            unit2: rec.get('unit2') * -1,
                            unit3: rec.get('unit3') * -1,
                            unit4: rec.get('unit4') * -1,
                            unit5: rec.get('unit5') * -1,
                            unit6: rec.get('unit6') * -1,
                            unit7: rec.get('unit7') * -1,
                            unit8: rec.get('unit8') * -1,
                            unit9: rec.get('unit9') * -1,
                            unit10: rec.get('unit10') * -1,
                            unit11: rec.get('unit11') * -1,
                            unit12: rec.get('unit12') * -1,
                            unit13: rec.get('unit13') * -1,
                            unit14: rec.get('unit14') * -1,
                            unit15: rec.get('unit15') * -1,                        
                            upcno: rec.get('upcno'),
                            userName: null,
                            userTime: null,
                            warehouse: market.includes(wvm.get('customer')) ? 'WH' : rec.get('warehouse')
                        });                                    
    
                        store.add(newRec);
                    }
                    else {
                        found_rec = store.getAt(found_index);
                        
                        if(found_rec != null) {
                            var txtUnit = rec.get('unit');
                            found_rec.set(txtUnit, found_rec.get(txtUnit) + (rec.get(txtUnit) * -1));
                            /*
                            found_rec.set({
                                unit1: found_rec.get('unit1') + (rec.get('unit1') * -1),
                                unit2: found_rec.get('unit2') + (rec.get('unit2') * -1),
                                unit3: found_rec.get('unit3') + (rec.get('unit3') * -1),
                                unit4: found_rec.get('unit4') + (rec.get('unit4') * -1),
                                unit5: found_rec.get('unit5') + (rec.get('unit5') * -1),
                                unit6: found_rec.get('unit6') + (rec.get('unit6') * -1),
                                unit7: found_rec.get('unit7') + (rec.get('unit7') * -1),
                                unit8: found_rec.get('unit8') + (rec.get('unit8') * -1),
                                unit9: found_rec.get('unit9') + (rec.get('unit9') * -1),
                                unit10: found_rec.get('unit10') + (rec.get('unit10') * -1),
                                unit11: found_rec.get('unit11') + (rec.get('unit11') * -1),
                                unit12: found_rec.get('unit12') + (rec.get('unit12') * -1),
                                unit13: found_rec.get('unit13') + (rec.get('unit13') * -1),
                                unit14: found_rec.get('unit14') + (rec.get('unit14') * -1),
                                unit15: found_rec.get('unit15') + (rec.get('unit15') * -1)                                
                            });
                            */

                            found_rec.set('totalUnit', found_rec.get('unit1') + found_rec.get('unit2') + found_rec.get('unit3') + found_rec.get('unit4') + found_rec.get('unit5') + found_rec.get('unit6') + 
                                found_rec.get('unit7') + found_rec.get('unit8') + found_rec.get('unit9') + found_rec.get('unit10') + found_rec.get('unit11') + found_rec.get('unit12') + found_rec.get('unit13') + found_rec.get('unit14') + found_rec.get('unit15')); 

                            found_rec.set('extPrice', found_rec.get('totalUnit') * found_rec.get('price'));       
                        }
                    }

                    //grid.getSelectionModel().select(0, true);
                    //subTotal = subTotal + (rec.get('extPrice') * -1);
                });        
                
                me.calculateSum(store);
                /*
                cm_rec.set('subtotal', subTotal);

                misc = subTotal * -0.18;
                cm_rec.set('misc', misc);
                
                total = subTotal + cm_rec.get('discount') + cm_rec.get('misc') + cm_rec.get('freight');
                cm_rec.set('total', total);

                //override = grid.getPlugin('rowExpander');                
                //override.expandAll();          
                console.log('TT', cm_rec.get('subtotal'), cm_rec.get('total'), subTotal, total);          
                */
                grid.setLoading(false);
                me.win2.close();

            }, me);

            mw.mask();
            //console.log('sho', form, fvm);                        
        });
        
    },
    
    onSaveClick: function(action){
        var me = this,
            view = me.getView(),            
            vm = view.getViewModel(),
            form = view.down('form'),            
            grid = view.up('grid'),
            rec = vm.get('theCM'),
            session = vm.getSession(),
            changes = session.getChanges(),
            batch = session.getSaveBatch(); 

        if(form.isValid()){
            
            //var jsonChanges = JSON.stringify(changes, null, 4);
            console.log('Batch', changes, batch);
            //var changes = me.getView().getSession().getChanges();
            //session.save();

            if(changes != null && changes["cm.Detail"] != undefined){
                //delete changes["cm.Detail"];
            }
            
            if(batch !== undefined){
                var processMask = new Ext.LoadMask({
                    msg: 'Saving... Please wait',
                    target: view
                });

                batch.on({
                    complete: function(batch, op){

                        var response = op.getResponse();
                        console.log('batch complete', op, response, op.success, op.error);
                        //refresh In-Review
                        //me.onClose();

                        view.up('window').destroy();
                        
                        if(op.success) {
                            Ext.Msg.alert('Status', 'Changes saved successfully.', function(a){
                                /*
                                processMask.hide('', function() {                            
                                
                                });
                                */
                               grid.getStore().reload();
    
                            });
                        }
                                                
                                                                                               
                    },
                    exception: function(batch, op){
                        Ext.Msg.alert('Status', 'Error! Code:' + op.error.status + ' - ' + op.error.statusText, function(a){
                            /*
                            processMask.hide('', function() {                            
                            
                            });
                            
                            grid.getStore().reload();
                            */
                        });
                        
                    }
                });

                processMask.show();
                batch.start();
                
            }
            else {
                Ext.Msg.alert('No Changes', 'There are no changes to the session.');
            }
                             
            /*
            if (changes !== null) {
                new Ext.window.Window({
                    autoShow: true,
                    title: 'Session Changes',
                    modal: true,
                    width: 600,
                    height: 400,
                    layout: 'fit',
                    items: {
                        xtype: 'textarea',
                        value: JSON.stringify(changes, null, 4)
                    }
                });
            }
            else {
                Ext.Msg.alert('No Changes', 'There are no changes to the session.');
            }                    
            */
        }
    },

    onAddItemClick: function(b) {
        var me = this,
        //form = me.getView(),
            refs = this.getReferences();

        //this.showWindow(btn, null);

        var me = this,
            form = me.getView(),
            //refs = this.getReferences(),
            vm = me.getViewModel(),            
            grid = form.lookupReference('cm-grid'),
            store = grid.getStore(),
            rowEdit = grid.getPlugin("cmGridRowEdit"),
            override = grid.getPlugin('cmRowExpander'),
            cmrec = vm.get('theCM');

        rowEdit.cancelEdit();

        var prevRecordCount = store.getCount();

        var rec = store.insert(0, {            
            Intlcurrency: "",
            Intlextprice: 0,
            Intlprice: 0,
            line: prevRecordCount + 1,
            //avgcost: null,
            //bundle: null,
            bundlePerBox: 0,
            cmno: cmrec.get('cmno'),
            //cmreason: null,
            //color: item.color,
            comrate1: 0,
            comrate2: 0,
            //damagereason: null,
            //deletedInvoiceNo: null,
            //descript: item.descript,
            //extPrice: item.extPrice * -1,                        
            //invoiceNO: item.invoiceNo,
            //line: item.line,
            //memo: "",
            //numOfBundle: null,
            //numbox: null,
            //ohs: 273,
            //pcsPerBox: null,
            pcsPerBundle: 0,
            //price: item.price,
            //price5: item.price5,
            //radid: null,
            //rano: null,
            salesrep1: 'VEE',
            salesrep2: 'VEE',            
            //sodid: item.sodid,
            sold_invoiceno: cmrec.get('sold_invoiceno'),
            sono: cmrec.get('sono'),
            sosno: cmrec.get('sosno'),
            //style: item.style,
            //style_price: item.style_price,
            //taxRate: null,
            //taxable: null,                                  
            userName: null,
            userTime: null,
            warehouse: cmrec.get('warehouse')
        });
        
        me.calculateSum(store);

        override.expand(0); 

        rowEdit.startEdit(0, 0);
    },

    onCopyItemClick: function(b) {
        var me = this,
            form = me.getView(),
            grid = form.lookupReference('cm-grid'),
            session = me.getViewModel().getSession(),            
            d = grid.getSelection()[0];

        var prevRecordCount = grid.getStore().getCount();

        var nd = d.copy(null, session);
        nd.set('line', prevRecordCount + 1);
        //console.log('onCopyStyleClick - before', d);
        grid.getStore().insert(0, nd);

        me.calculateSum(store);
    },

    onEditItemClick: function(b) {
        var me = this,
            form = me.getView(),
            grid = form.lookupReference('cm-grid'),
            selection = grid.getSelection()[0];
            rowEdit = grid.getPlugin("cmGridRowEdit");

        //console.log('onEdit', selection)
        //this.showWindow(btn, selection);            

        rowEdit.cancelEdit();
        rowEdit.startEdit(selection, 0);   
    },

    onDeleteItemClick: function(b) {
        var me = this,
        form = me.getView(),
        grid = form.lookupReference('cm-grid'),
        store = grid.getStore(),
        selection = grid.getSelection()[0];
            
        //selection = grid.getSelectionModel().getSelection()[0];
        //store.remove(grid.getSelection()[0]);
        selection.drop();
        grid.getSelectionModel().deselectAll();
    }

});
