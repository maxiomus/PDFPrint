Ext.define('CM.view.n41.ListController', {
    extend: 'Ext.app.ViewController',

    alias: 'controller.n41-list',
    
    requires: [
        'Ext.exporter.text.CSV',
        'Ext.exporter.text.TSV',
        'Ext.exporter.text.Html',
        'Ext.exporter.excel.Xml',
        'Ext.exporter.excel.Xlsx'
    ],

    listen: {
        component: {
            'window': {
                destroy: function(w){
                    //this.mv.unmask();
                    var me = this,
                        text = me.getView().down('textfield[name=invoice-search]');      

                    text.enable(true);
                    text.focus(false, 10);
                }
            }
        }
    },

    init: function(){
        var me = this;

        //me.mv = CreditMemo.app.getMainView();
        /*
        Ext.Ajax.request({
            url: 'resources/data/stores.json',
            scope: me,
            success: function(response){
                var o = {};

                try {
                    o = Ext.decode(response.responseText);
                }
                catch(e){
                    alert(e.message);
                    return;
                }

                if(!o.success){
                    // @todo error handling
                    alert("Unknow error occurs!");
                    return;
                }

                Ext.Object.each(o.stores, function(key, value, itself){
                    var store = me.getViewModel().getStore(key);
                    //console.log(store, key, value)
                    if(store && value){
                        store.loadData(value);
                    }
                });
            },
            failure: function(response){

            }
        });
        */
        
    },

    onToggle: function(sb, b, p){
        console.log('onToggle', sb, b, p);
        var me = this,
            view = me.getView(),
            vm = me.getViewModel(),
            search = view.down('textfield[name=invoice-search]');

        vm.set('scan_type', b.getText());
        search.focus(false, 10);
    },

    onTriggerSearch: function(b){        
        var me = this,
            view = me.getView(),
            search = view.down('textfield[name=invoice-search]'),
            typeSelect = view.down('segmentedbutton[name=scan-type]'),            
            searchNo = search.getValue();

        console.log('Search', typeSelect.getValue(), searchNo);
        if(!Ext.isEmpty(searchNo)) {            

            var processMask = new Ext.LoadMask({
                msg: 'Processing... Please wait',
                target: view
            });

            var urlString = '/WebApp/api/invoices/Carrier/' + searchNo;

            if(typeSelect.getValue() == 1) {
                urlString = '/WebApp/api/invoices/Shopify?orderno=' + encodeURIComponent(searchNo);
            }

            me.win = view.add({
                xtype: 'mainwindow',
                title: 'Create Credit Memo',
                renderTo: Ext.getBody()
            });
                
            processMask.show();

            Ext.Ajax.request({
                url : urlString,
                method : 'GET',
                
                params : {     
                    //style: combo.getValue(),
                    //color: color.getValue()               
                    //page: 1,
                    //start: 0,
                    //limit: 100                    
                },

                //disableCaching : true,
                success : function(response, options) {                    
    
                    var rec = JSON.parse(response.responseText);   
                    console.log('request', rec);
                    
                    /*
                    selection.set('style_id', rec.data["style_id"]);
                    selection.set('style', rec.data["style"]);
                    selection.set('color', rec.data["color"]);
                    selection.set('descript', rec.data["descript"]);
                    selection.set('price', rec.data["price"]);                        
                    selection.set('style_price', rec.data["price5"]);                        
                    selection.set('bundle', rec.data["bundle"]);
                    selection.set('season', rec.data["season"]);
                    selection.set('cancelDate', Ext.Date.getLastDateOfMonth(new Date()));                                                    
                    selection.set('salesrep1', rec.data["salesrep1"]);
                    selection.set('salesrep2', rec.data["salesrep2"]);                                            
                    selection.set('sizeCat', rec.data["sizeCat"]);                              
                    selection.set('size1', rec.data["Size1"]);
                    selection.set('size2', rec.data["Size2"]);
                    selection.set('size3', rec.data["Size3"]);
                    selection.set('size4', rec.data["Size4"]);
                    selection.set('size5', rec.data["Size5"]);
                    selection.set('size6', rec.data["Size6"]);
                    selection.set('size7', rec.data["Size7"]);
                    selection.set('size8', rec.data["Size8"]);
                    selection.set('size9', rec.data["Size9"]);
                    selection.set('size10', rec.data["Size10"]);
                    selection.set('size11', rec.data["Size11"]);
                    selection.set('size12', rec.data["Size12"]);
                    selection.set('size13', rec.data["Size13"]);
                    selection.set('size14', rec.data["Size14"]);
                    selection.set('size15', rec.data["Size15"]);                                                      
                                                              
                    price.setValue(rec.data["price"]);
                    */
                    //season.setValue(rec.data["season"]);
                    //cancelDate.setValue(rec["cancelDate"]);                    
    
                    //rowEdit.cancelEdit();
                    //rowEdit.startEdit(selection, 0);                       
                    
                    me.win.show('', function(){
                        var form = me.win.down('mainform'),
                            fvm = form.getViewModel(),                               
                            upc = me.win.down('textfield[name=upc-search]');
                                
                        search.setValue('');
                        search.disable(true);            
                        upc.focus();
    
                        fvm.set('theInvoice', rec.data);
    
                        me.processCM(fvm, rec, processMask);
                        //console.log('List - Show', form, form.up('grid'));                        
                    });
                },
                failure : function(response, options) {
                    //var result = JSON.parse(response.responseText);
                    //console.log('failed!', response, options); 
                    search.setValue('');
                    search.enable();
                    search.focus();
    
                    console.log('failure', response);
                    processMask.hide('', function(){
                        //Ext.Msg.alert('Error', 'Error occurred');                                        
                        var msg = 'Error occurs! ' + response.statusText;
                        Ext.Msg.show({
                            title: 'Error! ' + response.status,
                            icon: Ext.MessageBox.WARNING,
                            buttons: Ext.Msg.OK,
                            message: msg
                        });   
                    });                                    
                },
                callback: function(response, options){
                    
                },
                scope : this
            });
        }
        else {
            Ext.Msg.show({
                title: 'Warning!',
                icon: Ext.MessageBox.WARNING,
                buttons: Ext.Msg.OK,
                message: 'Please Scan Tracking #'
            }) 
        }        
    }, 

    onActionEdit: function(b){        
        var me = this,
            listGrid = me.getView(),            
            oRec = listGrid.getSelection()[0],                
            search = listGrid.down('textfield[name=invoice-search]');

        //console.log('edit', oRec);
        if(!Ext.isEmpty(oRec)) {                                                           

            var processMask = new Ext.LoadMask({
                msg: 'Processing... Please wait',
                target: listGrid
            });  

            me.win = listGrid.add({
                xtype: 'mainwindow',
                title: 'Edit Credit Memo',
                renderTo: Ext.getBody()
            });                                                          

            processMask.show();

            me.win.show('', function(){
                var form = me.win.down('mainform'),                    
                    fvm = form.getViewModel(),                               
                    upc = me.win.down('textfield[name=upc-search]'),
                    sold_invoiceno = form.down('textfield[name=sold_invoiceno]'),
                    sono = form.down('textfield[name=orderNO]');
                                               
                /*
                setTimeout(function(){
                    
                }, 10);
                */
                
                search.setValue('');
                search.disable(true);            
                ///upc.focus();                           
                sold_invoiceno.setReadOnly(true);
                sono.setReadOnly(true);

                //fvm.set('theCM', cmrec);
                fvm.linkTo('theCM', {
                    type: 'n41.CMHeader',
                    id: oRec.data.CMNO
                }); 

                var binding = fvm.bind('{theCM}', function(rec) {
    
                    var grid = form.down('grid');
                        rowEdit = grid.getPlugin("cmGridRowEdit"),
                        override = grid.getPlugin('cmRowExpander'),    
                        store = rec.CreditMemoDetails();
                        //combo = form.down('combo[name="shipTo"]'),
                        //comboStore = combo.getStore();                

                    rowEdit.cancelEdit(); 
                    
                    /*
                    console.log('after', comboStore);
                    comboStore.on('beforeload', function(s){
                        console.log('beforeload', s);
                        Ext.apply(s.getProxy().extraParams, {                        
                            type: rec.get('customer')
                        });
                    });
                    */

                    //store.loadData(rec.get('cmitems'));                                                            

                    //console.log('Binding', rec, grid);
                    if(grid){
                        var columns = grid.getColumns();
                        Ext.each(columns, function(col, idx){                        
                        
                            if(idx > 4 && idx < 16) {
                                index = idx - 4;  
                                //col.setText('');             
                            }                        
                        });
                    }
                    
                    grid.getSelectionModel().select(0, true); 

                    setTimeout(function(){
                        override.expandAll();
                    }, 10);
                    
                    fvm.getView().setLoading(false);
                    binding.destroy();
                    processMask.hide('', function(){
                        //Ext.Msg.alert('Error', 'Error occurred');                                        
                    });
                });
        
                if(binding){
                    fvm.getView().setLoading(false);                    
                }
                //console.log('List - Show', form, form.up('grid'));                        
            });

            /*
            if() {
                me.win.show('', function(){
                    var form = me.win.down('mainform'),
                        fvm = form.getViewModel(),                               
                        upc = me.win.down('textfield[name=upc-search]');
                            
                    track.setValue('');
                    track.disable(true);            
                    ///upc.focus();                           
    
                    //fvm.set('theCM', cmrec);
                     
    
                    binding = fvm.bind('{theCM}', function(rec){
        
                        var grid = form.down('grid');
                            //store = grid.CreditMemoItems();
    
                        console.log('Binding', rec);
                        if(grid){
                            var columns = grid.getColumns();
                            Ext.each(columns, function(col, idx){                        
                            
                                if(idx > 4 && idx < 16) {
                                    index = idx - 4;  
                                    //col.setText('');             
                                }                        
                            });
                        }
                        
                        grid.getSelectionModel().select(0, true); 
    
                        fvm.getView().setLoading(false);
                        binding.destroy();
                    });
            
                    if(binding){
                        fvm.getView().setLoading(false);
                        processMask.hide('', function(){
                            //Ext.Msg.alert('Error', 'Error occurred');                                        
                        });
                    }
                    //console.log('List - Show', form, form.up('grid'));                        
                });
            }
            else {

            }            
            
            
            Ext.Ajax.request({
                url : '/WebApp/api/CreditMemos/' + oRec.data.CMNO,
                method : 'GET',
                
                params : {     
                    //style: combo.getValue(),
                    //color: color.getValue()               
                    //page: 1,
                    //start: 0,
                    //limit: 100                    
                },
                //disableCaching : true,
                success : function(response, options) {                    
    
                    var rec = JSON.parse(response.responseText);   
                    console.log('request', rec);
                    
                    
                },
                failure : function(response, options) {
                    //var result = JSON.parse(response.responseText);
                    //console.log('failed!', response, options); 
                    track.setValue('');
                    track.enable();
                    track.focus();
    
                    console.log('failure', response);
                    processMask.hide('', function(){
                        //Ext.Msg.alert('Error', 'Error occurred');                                        
                        var msg = 'Error occurs! ' + response.statusText;
                        Ext.Msg.show({
                            title: 'Error! ' + response.status,
                            icon: Ext.MessageBox.WARNING,
                            buttons: Ext.Msg.OK,
                            message: msg
                        });   
                    });                                    
                },
                callback: function(response, options){
                    
                },
                scope : this
            });
            */
        }
        else {
            Ext.Msg.show({
                title: 'Warning!',
                icon: Ext.MessageBox.WARNING,
                buttons: Ext.Msg.OK,
                message: 'Please Scan Tracking #'
            }) 
        }        
    }, 

    onActionDelete: function(b) {
        var me = this,
            grid = me.getView();

        Ext.Msg.show({
            title:'Warning!',
            message: 'Are you sure you want to delete this?',
            buttons: Ext.Msg.OKCANCEL,
            icon: Ext.Msg.QUESTION,
            fn: function(btn) {
                if (btn === 'ok') {
                    //grid.getStore().remove(rec);                    
                    var store = grid.getStore(),
                        rec = grid.getSelection()[0];

                    rec.drop();
                    //me.saveStore(grid, me.getView());
                    var processMask = new Ext.LoadMask({
                        msg: 'Saving... Please wait',
                        target: grid
                    });

                    processMask.show(); 

                    store.sync({                    
                        success: function(batch, opts) {                                                                                               
                            processMask.hide('', function() {
                                Ext.Msg.alert('Status', 'Changes saved successfully.', function(){
                                    
                                });
                            });                
                        },
                        failure: function(batch, opts) {
                            console.log('failure', batch.exceptions[0].error.response);
                            var resp = batch.exceptions[0].error.response;
                            processMask.hide('', function() {
                                Ext.Msg.alert(resp.statusText + ' - ' + resp.status, resp.responseJson.Message);
                            });
                        },
                        callback: function (batch, opts) {
                            console.log('callback', batch, opts);
                            
                        }
                    });
                }
            }
        });
    },

    onActionRefresh: function(b, c){
        var me = this,
            view = me.getView(),
            text = me.getView().down('textfield[name=invoice-search]');

        //console.log('onRefresh');

        view.getStore("n41cms").reload();
        text.focus(false, 10);
    },

    onActionExport: function(b, e) {
        var me = this,
            view = me.getView();

        view.saveDocumentAs({
            type: 'xlsx',                   
            title: 'Sample',
            fileName: 'sample.xlsx'
        })
    },

    onActionSave: function(b, e){
        var me = this,
            grid = me.getView(),
            vm = me.getViewModel(),
            store = grid.getStore(),
            session = vm.getSession(),
            batch = session.getSaveBatch(),
            changes = session.getChanges();

        console.log('onActionSave', session, batch, changes);                
               
        //console.log(vm, session, changes);
        /*       
        if(batch !== undefined){
            var processMask = new Ext.LoadMask({
                msg: 'Saving... Please wait',
                target: me.view
            });

            batch.on({
                operationcomplete: function(batch, op){                    
                    var objResp = op.getResponse();
                    
                    if(!Ext.isEmpty(objResp)){
                        
                    }
                },
                complete: function(batch, op){                    
                    var objResp = op.getResponse();
                    
                    if(!Ext.isEmpty(objResp)){
                        console.log(objResp.responseJson);    
                    }

                    processMask.hide('', function() {
                        Ext.Msg.alert('Status', 'Changes saved successfully.');
                    });

                },
                exception: function(batch, op){
                    processMask.hide('', function(){
                        //Ext.Msg.alert('Error', 'Error occurred');
                        var objResp = op.error.response;
                        //console.log(objResp)
                        if(!Ext.isEmpty(objResp)){
                            //var response = JSON.parse(objResp.responseText);
                            Ext.Msg.alert(objResp.statusText, objResp.responseText);
                        }

                    });
                }
            });

            processMask.show('', function(){

            });
            batch.start();
        }
        else {
            Ext.Msg.alert('No Changes', 'There are no changes to the session.');
        }
        */
    },      
    
    onSelect: function(rm, rec, idx, e){
        //rm.deselect(rec, true);
        var me = this,        
            text = me.getView().down('textfield[name=invoice-search]');
        
        text.focus(false, 10);
        console.log('onSelect', rec);
    },

    handleKeyDown:function(c, e) {
        if(e.getKey() === e.F4) {
            c.focus(false, 10);
        }
    },

    handleSpecialKey: function(f, e) {
        //console.log('List textfield', e);
        var me = this,        
            text = me.getView().down('textfield[name=invoice-search]');

        if(e.getKey() === e.ENTER) {
            var task = new Ext.util.DelayedTask(function(){
                f.fireEvent('triggersearch', f);
            });
            task.delay(10);
        }
   
        
    },

    onSearchFocus: function(txt, evt) {
        this.lookup('statusbar').setStatus({
            text: 'Ready To Scan',
            iconCls: 'x-status-valid'
        });
    },

    onSearchBlur: function(txt, evt) {
        this.lookup('statusbar').setStatus({
            text: 'Not Ready',
            iconCls: 'x-status-error'
        });
    },

    onItemContextMenu:function(h, j, k, g, l){
        l.stopEvent();

        var i = h.getSelectionModel();
        if(!i.isSelected(g)){
            i.select(g);
        }
        this.view.contextmenu.showAt(l.getXY());
    },

    /**
     *
     * @param f Ext.form.field.Text
     * @param c {Object}
     */
    onNewClick: function(f, c){
        //console.log(f, c);
        f.getTrigger('clear').show();
    },

    onTriggerClear: function(f, c){
        //console.log(f, c);
        f.getTrigger('clear').hide();
        f.setValue('');
    },

    processCM: function(vm, res, mask){
        var me = this,
            session = vm.getSession();                

        //var cRec = vm.get('theCM');
        if(!Ext.isEmpty(session.data['n41.CMHeader']) && !session.data['n41.CMHeader'].hasOwnProperty(id)) {
            //console.log(session.data)
            session.data['n41.CMHeader'] = null;
            session.data['n41.CMDetail'] = null;            
        }

        var binding = null;
        
        /*
        August.model.cm.Header.getProxy().setHeaders({
            'Authorization' : 'Bearer ' + localStorage.getItem('access_token')
        });
        */

        vm.linkTo('theCM', {
            type: 'n41.CMHeader',
            create: true
        });        
       
        var invData = vm.get('theInvoice');        
        //var lines = this.getLineItems(invData);                

        binding = vm.bind('{theCM}', function(rec) {            
            
            console.log('binding', vm.getSession(), rec, invData);
            //rec.set('invoiceno',  0);
            rec.set('invoiceDate', new Date());
            rec.set('status', 'Open');
            rec.set('cancelDate', new Date());
            //warehouse', '00',
            rec.set('customer', invData.customer);
            rec.set('sold_invoiceno', invData.invoiceno);
            rec.set('orderNO', invData.orderNO);
            rec.set('customerpono', invData.customerpono);
            rec.set('division', invData.division);
            rec.set('shipvia', invData.shipvia);
            rec.set('shipTo', invData.shipTo);
            rec.set('billTo', invData.billTo);
            //rec.set('shiptoStore', res.data.shiptoStore);
            //subtotal', data.subtotal * -1,
            rec.set('discount', invData.discount * -1);
            rec.set('misc', invData.misc * -1);            
            //rec.set('freight', invData.freight * -1);
            //total', data.total * -1,
            rec.set('term', invData.term);
            rec.set('factor', invData.factor);
            rec.set('CreateUser', CM.LoggedInUser.get('nvltUser').trim());
            rec.set('CreateTime', new Date());
            rec.set('userName', CM.LoggedInUser.get('nvltUser').trim());
            rec.set('userTime', new Date());
            rec.set('salesrep1', invData.salesrep1);
            rec.set('salesrep2', invData.salesrep2);            
            rec.set('voidReason', invData.voidReason);
            //rec.set('paidamt', res.data.paidamt);
            rec.set('paidamt', 0);
            rec.set('paymentcode', invData.paymentcode);
            rec.set('memocode', invData.memocode);
            rec.set('memo', invData.memo);
            rec.set('housememo', invData.housememo);
            rec.set('store', invData.store);
            //rec.set('trackingNo', invData.trackingNo);
            //rec.set('orderLines', invData.orderLines);
            //rec.set('upcs', invData.upcs);
            //rec.set('quantities', invData.quantities);
            //rec.set('lineItems', lines);
            
            var grid = me.win.down('grid'),
                store = grid.getStore(),                
                rowEdit = grid.getPlugin("cmGridRowEdit"),
                override = grid.getPlugin('cmRowExpander'),                
                misc = 0,
                subTotal = 0,
                total = 0;
            
            rowEdit.cancelEdit();            

            if(res.items){
                var found_index = -1,
                    found_rec = null,
                    newRecords = [];

                Ext.each(res.items, function(item, idx){                                        

                    newRecords = store.getNewRecords();

                    found_rec = Ext.Array.findBy(newRecords, function(r, i) {                        
                        //console.log('r', r.get('style'), item.style, r.get('color'), item.color, (r.get('style') == item.style && r.get('color') == item.color));
                        return r.get('style') == item.style && r.get('color') == item.color;                                                    
                    });                                            

                    if(found_rec == null) {

                        var newRec = Ext.create('CM.model.n41.CMDetail', {
                            Intlcurrency: "",
                            Intlextprice: 0,
                            Intlprice: 0,
                            //avgcost: null,
                            //bundle: null,
                            bundlePerBox: 0,
                            cmno: rec.get('id'),
                            //cmreason: null,
                            color: item.color,
                            comrate1: 0,
                            comrate2: 0,
                            //damagereason: null,
                            //deletedInvoiceNo: null,
                            descript: item.descript,
                            extPrice: item.extPrice * -1,                        
                            invoiceNO: item.invoiceNo,
                            line: item.line,
                            memo: "",
                            //numOfBundle: null,
                            //numbox: null,
                            //ohs: 273,
                            //pcsPerBox: null,
                            pcsPerBundle: 0,
                            price: item.price,
                            price5: item.price5,
                            //radid: null,
                            //rano: null,
                            salesrep1: item.salesrep1,
                            salesrep2: item.salesrep2,
                            size1: item.size1,
                            size2: item.size2,
                            size3: item.size3,
                            size4: item.size4,
                            size5: item.size5,
                            size6: item.size6,
                            size7: item.size7,
                            size8: item.size8,
                            size9: item.size9,
                            size10: item.size10,
                            size11: item.size11,
                            size12: item.size12,
                            size13: item.size13,
                            size14: item.size14,
                            size15: item.size15,
                            sodid: item.sodid,
                            sold_invoiceno: rec.get('sold_invoiceno'),
                            sono: item.sono,
                            sosno: item.sosno,
                            style: item.style,
                            style_price: item.style_price,
                            //taxRate: null,
                            //taxable: null,
                            //totalUnit: item.totalUnit * -1,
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
                            //upcno: item.upcno,
                            userName: CM.LoggedInUser.get('nvltUser').trim(),
                            userTime: new Date(),
                            warehouse: item.warehouse
                        });                                        
    
                        //newRec.set(item.unit, item[item.unit] * -1);
                        newRec.set(item.unit, item.qty * -1);
                        //newRec.set('totalUnit', item[item.unit] * -1);
                        newRec.set('totalUnit', item.qty * -1);
                        
                        newRec.set('extPrice', newRec.get('totalUnit') * newRec.get('price'));
    
                        store.add(newRec);          
                        
                        //subTotal += newRec.get('extPrice');                                        
                    }
                    else {                        
                        
                        found_rec.set(item.unit, found_rec.get(item.unit) + (item[item.unit] * -1));
                            
                        found_rec.set('totalUnit', found_rec.get('unit1') + found_rec.get('unit2') + found_rec.get('unit3') + found_rec.get('unit4') + found_rec.get('unit5') + found_rec.get('unit6') + 
                            found_rec.get('unit7') + found_rec.get('unit8') + found_rec.get('unit9') + found_rec.get('unit10') + found_rec.get('unit11') + found_rec.get('unit12') + found_rec.get('unit13') + found_rec.get('unit14') + found_rec.get('unit15')); 

                        found_rec.set('extPrice', found_rec.get('totalUnit') * found_rec.get('price'));    

                        //subTotal += found_rec.get('extPrice'); 
                    }
                           
                    console.log('processCM add', found_rec, newRecords);
                                        
                    //override.expand(idx);
                });                

                //grid.getSelectionModel().select(0, true); 
                 
                var columns = grid.getColumns();
                Ext.each(columns, function(col, idx){                        
                
                    if(idx > 4 && idx < 16) {
                        //index = idx - 4;  
                        //col.setText('');             
                    }                        
                });

                invData.invoiceitems = res.items;
                //vm.set('theInvoice', invData);
            }
            
            store.each(function(d){
                subTotal += d.get('extPrice');
            });

            rec.set('subtotal', subTotal);                        
            //rec.set('misc', misc);            
            
            total = subTotal + rec.get('discount') + rec.get('misc') + rec.get('freight');
            rec.set('total', total);            

            vm.getView().setLoading(false);
            binding.destroy();
            
        });

        if(binding){
            vm.getView().setLoading(false);
            mask.hide('', function(){
                //Ext.Msg.alert('Error', 'Error occurred');                                        
            });
        }
    },

    getLineItems: function(data) {                
        var lines = {},
            //idx = 0,
            items, upcnos, qtys;
        
        if(!Ext.isEmpty(data.orderLines)){
            //console.log('Model', data.orderLines.split(','));
            items = data.orderLines.split(',');
            upcnos = data.upcs.split(','),
            qtys = data.quantities.split(',');
            
            Ext.Array.each(items, function(item, index, self){
                lines[upcnos[index]] = qtys[index];
            });
        }
            

        return lines;
    }
    
});