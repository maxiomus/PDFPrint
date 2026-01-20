Ext.define('CM.view.main.StyleListController', {
    extend: 'Ext.app.ViewController',
    
    alias: 'controller.main-stylelist',

    listen: {
        component: {
            'window': {
                close: function(w){
                    var me = this,
                        view = me.getView(),
                        form = view.up('mainform'),
                        //list = view.up('mainlist'),
                        //form = view.down('mainform'),            
                        upc = form.down('textfield[name=upc-search]');

                    upc.focus();
                }
            }
        }
    },

    init: function() {

    },

    onRender: function(g){
        
        var me = this,
            view = me.getView(),
            vm = view.getViewModel(),
            form = view.up('mainform'),
            fvm = form.getViewModel();
                    
        sold_rec = fvm.get('theInvoice'),
        cm_rec = fvm.get('theCM');                    
        
        console.log('gs', vm);        
        /*
        var binding = vm.bind('{soldinvoiceitems}', function(rec) {    
            g.getStore().loadRawData(sold_rec.invoiceitems, true);
            //console.log('binding', g.getStore());

            binding.destroy();
        }, this, {
            deep: true
        });        
        */
        g.contextmenu = Ext.create("Ext.menu.Menu", {
            items: [{
                text: 'Remove',
                iconCls: 'x-fa fa-plus-square blue-txt',
                tooltip: 'Remove...',
                handler: 'onRemoveInvoiceItem'
            },{
                text: 'Refresh',
                iconCls: 'x-fa fa-refresh',
                handler: 'onRefreshInvoiceItems'
            }]
        });
    },
    
    onCategoryChange: function(c, nv, ov) {
        console.log('onCategoryChanged', nv, ov);
        var me = this,
            view = me.getView(),
            vm = me.getViewModel(),
            grid = view.down('grid'),
            store = grid.getStore(),
            //custCb = c.previousSibling('combo'),
            cmrec = vm.get('theCM');

        /*
        var param = '{invoiceno}';
        if(nv == 'Customer Name') {
            param = '{customer}/{name}';
        }
        */
                
        store.reload();
    },

    onStoreBeforeLoad: function(s){                   
        var me = this,
            vm = me.getViewModel(),
            view = me.getView(),
            proxy = s.getProxy(),
            combo = view.down('combobox[name="category"]');
        
        proxy.setHeaders({
            'Authorization' : 'Bearer ' + localStorage.getItem('access_token')
        });

        //proxy.setUrl(proxy.url + vm.get('invoiceno'));
        proxy.setUrl('/WebApp/api/InvoiceItems/SoldInvoice/' + (combo.getValue() == 'Invoice #' ? vm.get('invoiceno') : vm.get('customer') + '/' + vm.get('name')));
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
            field = view.down('textfield[name="name-search"]'),
            customer = field.getValue(),
            grid = view.down('grid'),
            store = grid.getStore(),
            invData = vm.get('theInvoice'),
            cmHeader = vm.get('theCM');

        upc.setValue('');
        //console.log('UPC Search', vm);

        var market = ['MACYS MARKETPLACE', 'BLOOMINGDALES MP'];

        var model = market.includes(cmHeader.get('customer')) ? 'CM.model.cm.Detail' : 'CM.model.n41.CMDetail';

        if(invData.invoiceitems){
            
            Ext.each(invData.invoiceitems, function(item, idx){
                //console.log('upc check', upcno, item.upc);
                console.log('invData', item);
                if(upcno == item.upcno) {
                    var newRec = Ext.create(model, {                    
                        Intlcurrency: "",
                        Intlextprice: 0,
                        Intlprice: 0,
                        //avgcost: null,
                        //bundle: null,
                        bundlePerBox: 0,
                        cmno: cmHeader.get('id'),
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
                        sold_invoiceno: cmHeader.get('sold_invoiceno'),
                        sono: item.sono,
                        sosno: item.sosno,
                        style: item.style,
                        style_price: item.style_price,
                        //taxRate: null,
                        //taxable: null,
                        totalUnit: item.totalUnit * -1,
                        //totalbun: null,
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
                        upcno: item.upcno,
                        userName: null,
                        userTime: null,
                        warehouse: market.includes(cmHeader.get('customer')) ? 'WH' : item.warehouse
                    });                                        
    
                    
                }
                
            });

            store.add(newRec);
            //console.log('Grid', grid, newRec);
            me.calculateSum(store);                    
            grid.getSelectionModel().select(0, true); 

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
    }

});
