Ext.define('CM.model.security.User', {
    extend: 'CM.model.Base',

    fields: [
        'nvltUser', 'name', 'email', 'active', 'user_type', 'user_group', 'sr_manager', 'sr_group'
    ]
});
