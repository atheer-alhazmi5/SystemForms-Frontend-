/* ============================================
   نظام إدارة النماذج وسير الإجراءات
   Core Application Logic
   ============================================ */

// ==========================================
// CONFIGURATION
// ==========================================
const APP_CONFIG = {
    APP_NAME: 'نظام إدارة النماذج وسير الإجراءات',
    APP_ORG: 'إمارة منطقة المدينة المنورة',
    PRIMARY_COLOR: '#14573A',
    GOLD_COLOR: '#DBA102',
    STORAGE_KEYS: {
        TOKEN: 'auth_token',
        USER: 'current_user',
        USERS: 'system_users',
        FORMS: 'system_forms',
        SENT: 'sent_forms',
        RECEIVED: 'received_forms',
        REPLIES: 'form_replies',
        NOTIFICATIONS: 'notifications',
        CATEGORIES: 'form_categories',
        DEPARTMENTS: 'departments',
        STATUSES: 'user_statuses'
    },
    ROLES: {
        ADMIN: 'Admin',
        MANAGER: 'Manager',
        EMPLOYEE: 'Employee',
        STAFF: 'Staff'
    },
    ROLE_LABELS: {
        'Admin': 'مدير النظام',
        'Manager': 'مدير الوحدة التنظيمية',
        'UnitManager': 'مدير الوحدة التنظيمية',
        'Employee': 'ضابط اتصال',
        'Staff': 'موظف'
    },
    ITEMS_PER_PAGE: 5
};

// ==========================================
// DEFAULT DATA
// ==========================================
const DEFAULT_DEPARTMENTS = [
    { id: 1, name: 'الإدارة العامة للموارد البشرية', code: 'HR' },
    { id: 2, name: 'الإدارة العامة لتقنية المعلومات والتحول الرقمي', code: 'IT_DIGITAL' },
    { id: 3, name: 'إدارة تقنية المعلومات', code: 'IT' }
];

const DEFAULT_USERS = [
    {
        id: 1, username: 'admin', password: 'admin123',
        email: 'majed@emirate.gov.sa',
        firstName: 'ماجد', lastName: 'الحسيني',
        fullName: 'ماجد مرزوق لاحق الحسيني',
        role: 'Admin', roleLabel: 'مدير النظام',
        departmentId: 3, departmentName: 'إدارة تقنية المعلومات',
        status: 'Active'
    },
    {
        id: 2, username: 'atheer', password: 'password123',
        email: 'atheer@emirate.gov.sa',
        firstName: 'أثير', lastName: 'الحازمي',
        fullName: 'أثير علي الحازمي',
        role: 'Manager', roleLabel: 'مدير الوحدة التنظيمية',
        departmentId: 3, departmentName: 'إدارة تقنية المعلومات',
        status: 'Active'
    },
    {
        id: 3, username: 'rawan', password: 'password123',
        email: 'rawan@emirate.gov.sa',
        firstName: 'روان', lastName: 'التميمي',
        fullName: 'روان خالد التميمي',
        role: 'Employee', roleLabel: 'ضابط اتصال',
        departmentId: 3, departmentName: 'إدارة تقنية المعلومات',
        status: 'Active'
    },
    {
        id: 4, username: 'amal', password: 'password123',
        email: 'amal@emirate.gov.sa',
        firstName: 'أمل', lastName: 'الرحيلي',
        fullName: 'أمل سلمي الرحيلي',
        role: 'Employee', roleLabel: 'ضابط اتصال',
        departmentId: 3, departmentName: 'إدارة تقنية المعلومات',
        status: 'Active'
    },
    {
        id: 5, username: 'nujood', password: 'password123',
        email: 'nujood@emirate.gov.sa',
        firstName: 'نجود', lastName: 'الرشيدي',
        fullName: 'نجود الرشيدي',
        role: 'Staff', roleLabel: 'موظف',
        departmentId: 3, departmentName: 'إدارة تقنية المعلومات',
        status: 'Active'
    }
];

const AD_DIRECTORY = [
    { idNumber: '1234567890', fullName: 'سارة صالح الغامدي', email: 'sara@emirate.gov.sa', departmentId: 3 },
    { idNumber: '1122334455', fullName: 'فهد عبدالله الحربي', email: 'fahad@emirate.gov.sa', departmentId: 1 },
    { idNumber: '1010101010', fullName: 'خالد بن عبدالله العتيبي', email: 'khaled@emirate.gov.sa', departmentId: 3 },
    { idNumber: '2020202020', fullName: 'ريم صالح القحطاني', email: 'reem@emirate.gov.sa', departmentId: 1 },
    { idNumber: '3030303030', fullName: 'عمر محمد الشمري', email: 'omar@emirate.gov.sa', departmentId: 2 }
];

const DEFAULT_CATEGORIES = [
    { id: 1, name: 'نموذج نظام' },
    { id: 2, name: 'تقرير دوري' },
    { id: 3, name: 'طلب إداري' },
    { id: 4, name: 'استبيان عام' }
];

const FORM_ICONS = {
    document: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>',
    clipboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    building: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><line x1="9" y1="6" x2="9" y2="6.01"/><line x1="15" y1="6" x2="15" y2="6.01"/><line x1="9" y1="10" x2="9" y2="10.01"/><line x1="15" y1="10" x2="15" y2="10.01"/><line x1="9" y1="14" x2="9" y2="14.01"/><line x1="15" y1="14" x2="15" y2="14.01"/><line x1="9" y1="18" x2="15" y2="18"/></svg>',
    briefcase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
    plane: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    folder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>'
};

const DEFAULT_READY_FORMS = [
    {
        id: 'rf1', name: 'نموذج نقل المعرفة', description: 'نموذج توثيق ونقل المعرفة بين الموظفين والإدارات',
        icon: 'document', type: 'ready_made', category: 'نموذج عمل', categoryId: 1,
        createdBy: 'النظام', createdByDepartment: 'إدارة تقنية المعلومات',
        sections: [
            { id: 1, title: 'بيانات الناقل', questions: [
                { id: 1, text: 'اسم الموظف الناقل للمعرفة', type: 'short_answer', required: true, options: [] },
                { id: 2, text: 'الإدارة / القسم', type: 'short_answer', required: true, options: [] },
                { id: 3, text: 'المسمى الوظيفي', type: 'short_answer', required: true, options: [] },
                { id: 4, text: 'تاريخ النقل', type: 'date_only', required: true, options: [] }
            ]},
            { id: 2, title: 'تفاصيل المعرفة', questions: [
                { id: 5, text: 'عنوان المعرفة المنقولة', type: 'short_answer', required: true, options: [] },
                { id: 6, text: 'وصف تفصيلي للمعرفة', type: 'paragraph', required: true, options: [] },
                { id: 7, text: 'نوع المعرفة', type: 'multiple_choice', required: true, options: ['إجرائية', 'تقنية', 'إدارية', 'فنية'] },
                { id: 8, text: 'الفئة المستهدفة', type: 'checkboxes', required: true, options: ['موظفين جدد', 'نفس الإدارة', 'إدارات أخرى', 'جميع الموظفين'] },
                { id: 9, text: 'المرفقات والوثائق الداعمة', type: 'file_upload', required: false, options: [] },
                { id: 10, text: 'ملاحظات إضافية', type: 'paragraph', required: false, options: [] }
            ]}
        ]
    },
    {
        id: 'rf2', name: 'طلب انتداب رسمي', description: 'نموذج طلب الانتداب والسفر الرسمي',
        icon: 'plane', type: 'ready_made', category: 'طلب إداري', categoryId: 3,
        createdBy: 'النظام', createdByDepartment: 'إدارة تقنية المعلومات',
        sections: [
            { id: 1, title: 'بيانات الموظف', questions: [
                { id: 1, text: 'الاسم الرباعي', type: 'short_answer', required: true, options: [] },
                { id: 2, text: 'الرقم الوظيفي', type: 'short_answer', required: true, options: [] },
                { id: 3, text: 'الإدارة / القسم', type: 'short_answer', required: true, options: [] }
            ]},
            { id: 2, title: 'تفاصيل الانتداب', questions: [
                { id: 4, text: 'جهة الانتداب', type: 'short_answer', required: true, options: [] },
                { id: 5, text: 'مدينة الانتداب', type: 'short_answer', required: true, options: [] },
                { id: 6, text: 'الغرض من الانتداب', type: 'paragraph', required: true, options: [] },
                { id: 7, text: 'تاريخ بداية الانتداب', type: 'date_only', required: true, options: [] },
                { id: 8, text: 'تاريخ نهاية الانتداب', type: 'date_only', required: true, options: [] },
                { id: 9, text: 'وسيلة النقل', type: 'dropdown', required: true, options: ['طيران', 'سيارة حكومية', 'سيارة خاصة', 'قطار'] },
                { id: 10, text: 'هل يتطلب حجز فندقي؟', type: 'multiple_choice', required: true, options: ['نعم', 'لا'] },
                { id: 11, text: 'ملاحظات إضافية', type: 'paragraph', required: false, options: [] }
            ]}
        ]
    },
    {
        id: 'rf3', name: 'نموذج ابتكار', description: 'نموذج تقديم فكرة ابتكارية لتطوير العمل',
        icon: 'chart', type: 'ready_made', category: 'نموذج عمل', categoryId: 1,
        createdBy: 'النظام', createdByDepartment: 'إدارة تقنية المعلومات',
        sections: [
            { id: 1, title: 'بيانات صاحب الفكرة', questions: [
                { id: 1, text: 'اسم الموظف', type: 'short_answer', required: true, options: [] },
                { id: 2, text: 'الإدارة / القسم', type: 'short_answer', required: true, options: [] },
                { id: 3, text: 'البريد الإلكتروني', type: 'short_answer', required: true, options: [] }
            ]},
            { id: 2, title: 'تفاصيل الفكرة الابتكارية', questions: [
                { id: 4, text: 'عنوان الفكرة', type: 'short_answer', required: true, options: [] },
                { id: 5, text: 'وصف الفكرة بالتفصيل', type: 'paragraph', required: true, options: [] },
                { id: 6, text: 'المشكلة التي تعالجها الفكرة', type: 'paragraph', required: true, options: [] },
                { id: 7, text: 'الفوائد المتوقعة', type: 'paragraph', required: true, options: [] },
                { id: 8, text: 'مجال الابتكار', type: 'dropdown', required: true, options: ['تحسين إجراءات', 'تقنية معلومات', 'خدمة المستفيدين', 'بيئة العمل', 'أخرى'] },
                { id: 9, text: 'هل تحتاج الفكرة لميزانية؟', type: 'multiple_choice', required: true, options: ['نعم', 'لا', 'غير متأكد'] },
                { id: 10, text: 'مرفقات توضيحية (إن وجدت)', type: 'file_upload', required: false, options: [] }
            ]}
        ]
    },
    {
        id: 'rf4', name: 'محضر اجتماع', description: 'نموذج توثيق محاضر الاجتماعات الرسمية',
        icon: 'document', type: 'ready_made', category: 'تقرير دوري', categoryId: 2,
        createdBy: 'النظام', createdByDepartment: 'إدارة تقنية المعلومات',
        sections: [
            { id: 1, title: 'بيانات الاجتماع', questions: [
                { id: 1, text: 'عنوان الاجتماع', type: 'short_answer', required: true, options: [] },
                { id: 2, text: 'تاريخ الاجتماع', type: 'date_only', required: true, options: [] },
                { id: 3, text: 'وقت البداية', type: 'short_answer', required: true, options: [] },
                { id: 4, text: 'وقت النهاية', type: 'short_answer', required: true, options: [] },
                { id: 5, text: 'مكان الاجتماع', type: 'short_answer', required: true, options: [] },
                { id: 6, text: 'رئيس الاجتماع', type: 'short_answer', required: true, options: [] }
            ]},
            { id: 2, title: 'الحضور والمحتوى', questions: [
                { id: 7, text: 'أسماء الحاضرين', type: 'paragraph', required: true, options: [] },
                { id: 8, text: 'أسماء المعتذرين', type: 'paragraph', required: false, options: [] },
                { id: 9, text: 'جدول الأعمال', type: 'paragraph', required: true, options: [] },
                { id: 10, text: 'ملخص المناقشات', type: 'paragraph', required: true, options: [] },
                { id: 11, text: 'القرارات والتوصيات', type: 'paragraph', required: true, options: [] },
                { id: 12, text: 'المهام المطلوبة والمسؤول عنها', type: 'paragraph', required: true, options: [] },
                { id: 13, text: 'موعد الاجتماع القادم', type: 'date_only', required: false, options: [] },
                { id: 14, text: 'مرفقات', type: 'file_upload', required: false, options: [] }
            ]}
        ]
    }
];

// ==========================================
// DATA MANAGER
// ==========================================
class DataManager {
    static init() {
        if (!localStorage.getItem(APP_CONFIG.STORAGE_KEYS.USERS)) {
            const usersWithoutPasswords = DEFAULT_USERS.map(u => {
                const { password, ...user } = u;
                return user;
            });
            localStorage.setItem(APP_CONFIG.STORAGE_KEYS.USERS, JSON.stringify(usersWithoutPasswords));
        }
        if (!localStorage.getItem(APP_CONFIG.STORAGE_KEYS.DEPARTMENTS)) {
            localStorage.setItem(APP_CONFIG.STORAGE_KEYS.DEPARTMENTS, JSON.stringify(DEFAULT_DEPARTMENTS));
        } else {
            const depts = JSON.parse(localStorage.getItem(APP_CONFIG.STORAGE_KEYS.DEPARTMENTS) || '[]');
            const d2 = depts.find(d => d.id === 2);
            if (d2 && d2.name === 'الإدارة العامة للتميز المؤسسي') {
                d2.name = 'الإدارة العامة لتقنية المعلومات والتحول الرقمي';
                d2.code = 'IT_DIGITAL';
                localStorage.setItem(APP_CONFIG.STORAGE_KEYS.DEPARTMENTS, JSON.stringify(depts));
            }
        }
        if (!localStorage.getItem(APP_CONFIG.STORAGE_KEYS.CATEGORIES)) {
            localStorage.setItem(APP_CONFIG.STORAGE_KEYS.CATEGORIES, JSON.stringify(DEFAULT_CATEGORIES));
        }
        const storedForms = JSON.parse(localStorage.getItem(APP_CONFIG.STORAGE_KEYS.FORMS) || '[]');
        const currentVersion = 'v2';
        if (localStorage.getItem('forms_version') !== currentVersion) {
            const customForms = storedForms.filter(f => f.type !== 'ready_made');
            localStorage.setItem(APP_CONFIG.STORAGE_KEYS.FORMS, JSON.stringify([...DEFAULT_READY_FORMS, ...customForms]));
            localStorage.setItem('forms_version', currentVersion);
        }
        if (!localStorage.getItem(APP_CONFIG.STORAGE_KEYS.FORMS)) {
            localStorage.setItem(APP_CONFIG.STORAGE_KEYS.FORMS, JSON.stringify(DEFAULT_READY_FORMS));
        }
        if (!localStorage.getItem(APP_CONFIG.STORAGE_KEYS.SENT)) {
            localStorage.setItem(APP_CONFIG.STORAGE_KEYS.SENT, JSON.stringify([]));
        }
        if (!localStorage.getItem(APP_CONFIG.STORAGE_KEYS.RECEIVED)) {
            localStorage.setItem(APP_CONFIG.STORAGE_KEYS.RECEIVED, JSON.stringify([]));
        } else {
            const rec = JSON.parse(localStorage.getItem(APP_CONFIG.STORAGE_KEYS.RECEIVED) || '[]');
            let changed = false;
            rec.forEach(r => { if (r.targetId != null && r.recipientId == null) { r.recipientId = r.targetId; changed = true; } });
            if (changed) localStorage.setItem(APP_CONFIG.STORAGE_KEYS.RECEIVED, JSON.stringify(rec));
        }
        if (!localStorage.getItem(APP_CONFIG.STORAGE_KEYS.REPLIES)) {
            localStorage.setItem(APP_CONFIG.STORAGE_KEYS.REPLIES, JSON.stringify([]));
        }
        if (!localStorage.getItem(APP_CONFIG.STORAGE_KEYS.NOTIFICATIONS)) {
            localStorage.setItem(APP_CONFIG.STORAGE_KEYS.NOTIFICATIONS, JSON.stringify([]));
        }
    }

    static get(key) {
        try {
            return JSON.parse(localStorage.getItem(key)) || [];
        } catch { return []; }
    }

    static set(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    }

    static getUsers() { return this.get(APP_CONFIG.STORAGE_KEYS.USERS); }
    static setUsers(u) { this.set(APP_CONFIG.STORAGE_KEYS.USERS, u); }

    static getDepartments() { return this.get(APP_CONFIG.STORAGE_KEYS.DEPARTMENTS); }

    static getCategories() { return this.get(APP_CONFIG.STORAGE_KEYS.CATEGORIES); }
    static setCategories(c) { this.set(APP_CONFIG.STORAGE_KEYS.CATEGORIES, c); }

    static getForms() { return this.get(APP_CONFIG.STORAGE_KEYS.FORMS); }
    static setForms(f) { this.set(APP_CONFIG.STORAGE_KEYS.FORMS, f); }

    static getSentForms() { return this.get(APP_CONFIG.STORAGE_KEYS.SENT); }
    static setSentForms(s) { this.set(APP_CONFIG.STORAGE_KEYS.SENT, s); }

    static getReceivedForms() { return this.get(APP_CONFIG.STORAGE_KEYS.RECEIVED); }
    static setReceivedForms(r) { this.set(APP_CONFIG.STORAGE_KEYS.RECEIVED, r); }

    static getReplies() { return this.get(APP_CONFIG.STORAGE_KEYS.REPLIES); }
    static setReplies(r) { this.set(APP_CONFIG.STORAGE_KEYS.REPLIES, r); }

    static getNotifications() { return this.get(APP_CONFIG.STORAGE_KEYS.NOTIFICATIONS); }
    static setNotifications(n) { this.set(APP_CONFIG.STORAGE_KEYS.NOTIFICATIONS, n); }

    static getReadyForms() {
        return this.getForms().filter(f => f.type === 'ready_made');
    }

    static generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
    }

    static addNotification(notification) {
        const notifs = this.getNotifications();
        notifs.unshift({ id: 'n_' + this.generateId(), ...notification, isRead: false });
        this.setNotifications(notifs);
    }

    static getUnreadNotificationCount(userId) {
        return this.getNotifications().filter(n => (n.recipientId == userId || n.userId == userId) && !n.isRead).length;
    }
}

// ==========================================
// AUTH SERVICE
// ==========================================
class AuthService {
    static login(username, password) {
        const user = DEFAULT_USERS.find(u => u.username === username && u.password === password);
        if (!user) return { success: false, message: 'اسم المستخدم أو كلمة المرور غير صحيحة' };

        const allUsers = DataManager.getUsers();
        const storedUser = allUsers.find(u => u.username === username);

        if (storedUser && storedUser.status === 'Inactive') {
            return { success: false, message: 'الحساب غير مفعل. تواصل مع مدير النظام.' };
        }

        const { password: _, ...userData } = user;
        if (storedUser) {
            userData.status = storedUser.status;
            userData.role = storedUser.role;
            userData.roleLabel = APP_CONFIG.ROLE_LABELS[storedUser.role] || storedUser.roleLabel;
            userData.departmentId = storedUser.departmentId;
            userData.departmentName = storedUser.departmentName;
        }

        const token = 'tok_' + Date.now();
        try {
            sessionStorage.setItem(APP_CONFIG.STORAGE_KEYS.TOKEN, token);
            sessionStorage.setItem(APP_CONFIG.STORAGE_KEYS.USER, JSON.stringify(userData));
            localStorage.setItem(APP_CONFIG.STORAGE_KEYS.TOKEN, token);
            localStorage.setItem(APP_CONFIG.STORAGE_KEYS.USER, JSON.stringify(userData));
        } catch (e) { console.warn('Storage set failed:', e); }
        return { success: true, user: userData };
    }

    static logout() {
        sessionStorage.removeItem(APP_CONFIG.STORAGE_KEYS.TOKEN);
        sessionStorage.removeItem(APP_CONFIG.STORAGE_KEYS.USER);
        localStorage.removeItem(APP_CONFIG.STORAGE_KEYS.TOKEN);
        localStorage.removeItem(APP_CONFIG.STORAGE_KEYS.USER);
        window.location.href = getBasePath() + 'login.html';
    }

    static getCurrentUser() {
        try {
            let json = sessionStorage.getItem(APP_CONFIG.STORAGE_KEYS.USER);
            if (!json) json = localStorage.getItem(APP_CONFIG.STORAGE_KEYS.USER);
            return json ? JSON.parse(json) : null;
        } catch { return null; }
    }

    static isAuthenticated() {
        return !!(sessionStorage.getItem(APP_CONFIG.STORAGE_KEYS.TOKEN) || localStorage.getItem(APP_CONFIG.STORAGE_KEYS.TOKEN));
    }

    static requireAuth(allowedRoles = null) {
        const user = this.getCurrentUser();
        if (!user) { window.location.href = getBasePath() + 'login.html'; return null; }
        if (allowedRoles && !allowedRoles.includes(user.role)) {
            window.location.href = getBasePath() + this.getDefaultPage(user.role);
            return null;
        }
        return user;
    }

    static getDefaultPage(role) {
        switch(role) {
            case 'Admin': return 'forms.html';
            case 'Manager':
            case 'UnitManager': return 'dashboard.html';
            case 'Employee': return 'forms.html';
            case 'Staff': return 'inbox.html';
            default: return 'login.html';
        }
    }
}

function getBasePath() {
    if (typeof window === 'undefined') return 'pages/';
    var p = (window.location.pathname || '').replace(/\\/g, '/');
    if (p.indexOf('/pages/') >= 0 || p.endsWith('/pages')) {
        var i = p.lastIndexOf('/');
        return i >= 0 ? p.substring(0, i + 1) : 'pages/';
    }
    return 'pages/';
}

// ==========================================
// UTILITIES
// ==========================================
class Utils {
    static getHijriDate() {
        try {
            const formatter = new Intl.DateTimeFormat('ar-SA', {
                calendar: 'islamic-umalqura',
                year: 'numeric', month: 'long', day: 'numeric',
                weekday: 'long'
            });
            return formatter.format(new Date());
        } catch {
            return new Date().toLocaleDateString('ar-SA');
        }
    }

    static formatDate(date) {
        if (!date) return '-';
        try {
            return new Date(date).toLocaleDateString('ar-SA', { year: 'numeric', month: 'short', day: 'numeric' });
        } catch { return date; }
    }

    static formatDateTime(date) {
        if (!date) return '-';
        try {
            return new Date(date).toLocaleString('ar-SA', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
        } catch { return date; }
    }

    static formatTime(date) {
        if (!date) return '';
        try {
            return new Date(date).toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });
        } catch { return ''; }
    }

    static escapeHtml(str) {
        if (!str) return '';
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    static getFormIcon(iconName, size = 24) {
        const svg = FORM_ICONS[iconName] || FORM_ICONS.document;
        return `<span class="form-icon-svg" style="width:${size}px;height:${size}px;display:inline-flex;">${svg}</span>`;
    }

    static getStatusBadge(status) {
        const map = {
            'قائم': '<span class="badge bg-success-subtle text-success">قائم</span>',
            'منتهي': '<span class="badge bg-danger-subtle text-danger">منتهي</span>',
            'طلب تعبئة': '<span class="badge bg-primary-subtle text-primary">طلب تعبئة</span>',
            'تم الرد': '<span class="badge bg-success-subtle text-success">تم الرد</span>',
            'طلب اعتماد': '<span class="badge bg-warning-subtle text-warning">طلب اعتماد</span>',
            'تم الاعتماد والنشر': '<span class="badge bg-success-subtle text-success">تم الاعتماد والنشر</span>',
            'Active': '<span class="badge bg-success-subtle text-success"><span class="status-dot bg-success"></span> نشط</span>',
            'Inactive': '<span class="badge bg-danger-subtle text-danger"><span class="status-dot bg-danger"></span> غير نشط</span>',
            'نشط': '<span class="badge bg-success-subtle text-success">نشط</span>',
            'تحت التطوير': '<span class="badge bg-warning-subtle text-warning">تحت التطوير</span>'
        };
        return map[status] || `<span class="badge bg-secondary-subtle text-secondary">${status}</span>`;
    }

    static getFormStatus(form) {
        if (!form.endDate) return 'قائم';
        return new Date(form.endDate) >= new Date() ? 'قائم' : 'منتهي';
    }

    static getDuration(startDate, endDate) {
        if (!startDate || !endDate) return 'بدون مدة';
        const diff = Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24));
        return diff + ' يوم';
    }

    static getAvatar(name) {
        const initials = name ? name.charAt(0) : '?';
        return `<div class="user-avatar">${initials}</div>`;
    }

    static getUserById(id) {
        return DataManager.getUsers().find(u => u.id === parseInt(id));
    }

    static getDeptById(id) {
        return DataManager.getDepartments().find(d => d.id === parseInt(id));
    }
}

// ==========================================
// TOAST NOTIFICATIONS
// ==========================================
class Toast {
    static container = null;

    static init() {
        if (!this.container) {
            this.container = document.createElement('div');
            this.container.id = 'toast-container';
            this.container.className = 'toast-container position-fixed top-0 end-0 p-3';
            this.container.style.zIndex = '9999';
            document.body.appendChild(this.container);
        }
    }

    static show(message, type = 'info', duration = 3000) {
        this.init();
        const id = 'toast_' + Date.now();
        const bgClass = { success: 'bg-success', danger: 'bg-danger', warning: 'bg-warning text-dark', info: 'bg-info' }[type] || 'bg-info';
        const html = `
            <div id="${id}" class="toast align-items-center text-white ${bgClass} border-0 show" role="alert">
                <div class="d-flex">
                    <div class="toast-body">${message}</div>
                    <button type="button" class="btn-close btn-close-white me-2 m-auto" onclick="this.closest('.toast').remove()"></button>
                </div>
            </div>`;
        this.container.insertAdjacentHTML('beforeend', html);
        setTimeout(() => document.getElementById(id)?.remove(), duration);
    }

    static success(msg) { this.show(msg, 'success'); }
    static error(msg) { this.show(msg, 'danger'); }
    static warning(msg) { this.show(msg, 'warning'); }
    static info(msg) { this.show(msg, 'info'); }
}

// ==========================================
// MODAL HELPER
// ==========================================
class ModalHelper {
    static show(options) {
        const id = options.id || 'modal_' + Date.now();
        const sizeClass = options.size === 'lg' ? 'modal-lg' : options.size === 'xl' ? 'modal-xl' : options.size === 'sm' ? 'modal-sm' : '';
        const existing = document.getElementById(id);
        if (existing) existing.remove();

        const headerBg = options.headerBg || 'bg-white';
        const headerText = options.headerBg ? 'text-white' : '';

        const html = `
            <div class="modal fade" id="${id}" tabindex="-1" dir="rtl">
                <div class="modal-dialog ${sizeClass} modal-dialog-centered modal-dialog-scrollable">
                    <div class="modal-content">
                        <div class="modal-header ${headerBg} ${headerText}">
                            <h5 class="modal-title">${options.title || ''}</h5>
                            <button type="button" class="btn-close ${options.headerBg ? 'btn-close-white' : ''}" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">${options.body || ''}</div>
                        ${options.footer ? `<div class="modal-footer">${options.footer}</div>` : ''}
                    </div>
                </div>
            </div>`;

        document.body.insertAdjacentHTML('beforeend', html);
        const modal = new bootstrap.Modal(document.getElementById(id));
        modal.show();

        document.getElementById(id).addEventListener('hidden.bs.modal', function() {
            this.remove();
        });

        return { modal, id };
    }

    static close(id) {
        const el = document.getElementById(id);
        if (el) {
            const modal = bootstrap.Modal.getInstance(el);
            if (modal) modal.hide();
        }
    }

    static confirm(title, message) {
        return new Promise((resolve) => {
            const id = 'confirm_' + Date.now();
            this.show({
                id,
                title,
                body: `<p class="mb-0">${message}</p>`,
                footer: `
                    <button class="btn btn-secondary" data-bs-dismiss="modal">إلغاء</button>
                    <button class="btn btn-primary" id="${id}_ok">تأكيد</button>
                `,
                headerBg: 'bg-primary'
            });
            document.getElementById(id + '_ok')?.addEventListener('click', () => {
                this.close(id);
                resolve(true);
            });
            document.getElementById(id)?.addEventListener('hidden.bs.modal', () => resolve(false));
        });
    }
}

// ==========================================
// APP LAYOUT
// ==========================================
class AppLayout {
    static render(user) {
        const app = document.getElementById('app');
        if (!app) return;

        const unreadCount = DataManager.getUnreadNotificationCount(user.id);

        app.innerHTML = `
            ${this.renderTopBar()}
            ${this.renderHeader(user, unreadCount)}
            ${this.renderSubHeader()}
            <div id="app-body">
                ${this.renderSidebar(user)}
                <main id="main-content"></main>
            </div>
            ${this.renderFooter()}
        `;

        this.setActiveSidebar();
    }

    static renderTopBar() {
        const now = new Date();
        const dateStr = now.toLocaleDateString('ar-SA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', calendar: 'islamic-umalqura' });
        const timeStr = now.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });
        return `
        <div id="top-bar">
            <div class="top-bar-content">
                <div class="top-bar-right">
                    <span><i class="bi bi-calendar3" style="margin-left:6px;color:var(--sa-700);"></i> تاريخ اليوم: <strong style="margin-right:6px;">${dateStr}</strong></span>
                    <span class="top-bar-divider"></span>
                    <span><i class="bi bi-clock" style="margin-left:6px;color:var(--sa-700);"></i> <strong>${timeStr}</strong></span>
                </div>
                <div class="top-bar-left">
                    <button onclick="AppLayout.toggleHighContrast()" title="تباين الألوان"><i class="bi bi-eye"></i></button>
                    <button onclick="AppLayout.increaseFontSize()" title="تكبير الخط"><i class="bi bi-zoom-in"></i></button>
                    <button onclick="AppLayout.decreaseFontSize()" title="تصغير الخط"><i class="bi bi-zoom-out"></i></button>
                    <button onclick="AppLayout.toggleAccessibility()" title="إمكانية الوصول"><i class="bi bi-universal-access-circle"></i></button>
                </div>
            </div>
        </div>`;
    }

    static decreaseFontSize() {
        const root = document.documentElement;
        const current = parseFloat(getComputedStyle(root).fontSize);
        if (current <= 12) { root.style.fontSize = '16px'; }
        else { root.style.fontSize = (current - 2) + 'px'; }
    }

    static renderHeader(user, unreadCount) {
        return `
        <header id="main-header">
            <div class="header-content">
                <div class="header-right">
                    <img src="/assets/images/logo1.webp" alt="شعار" class="header-logo"
                         onerror="this.onerror=null;this.src='https://upload.wikimedia.org/wikipedia/commons/8/87/Emblem_of_Saudi_Arabia_%282%29.svg'">
                </div>
                <div class="header-center">
                    <h1 class="header-title">${APP_CONFIG.APP_NAME}</h1>
                </div>
                <div class="header-left">
                    <a href="/pages/notifications.html" class="notification-bell" title="الإشعارات">
                        <i class="bi bi-bell-fill"></i>
                        ${unreadCount > 0 ? `<span class="notification-dot">${unreadCount}</span>` : ''}
                    </a>
                    <div class="user-info">
                        <div class="user-avatar-circle"><i class="bi bi-person-fill"></i></div>
                        <div class="user-details">
                            <div class="user-name">${Utils.escapeHtml(user.fullName)}</div>
                            <div class="user-role">${Utils.escapeHtml(APP_CONFIG.ROLE_LABELS[user.role] || user.roleLabel)}</div>
                        </div>
                    </div>
                    <button onclick="AuthService.logout()" class="btn-logout" title="تسجيل الخروج">
                        <i class="bi bi-box-arrow-left"></i> خروج
          </button>
        </div>
            </div>
        </header>`;
    }

    static renderSubHeader() {
        return '';
    }

    static renderSidebar(user) {
        const items = this.getMenuItems(user.role);
        const total = items.length;
        return `
        <aside id="sidebar">
            <nav class="sidebar-nav">
                ${items.map(item => `
                    <a href="${item.href}" class="sidebar-item" data-page="${item.page}">
                        <div class="sidebar-icon">
                            <i class="bi ${item.icon}"></i>
                        </div>
                        <span class="sidebar-text">${item.text}</span>
                    </a>
                `).join('')}
            </nav>
        </aside>`;
    }

    static renderFooter() {
        return `
        <footer id="main-footer">
            <div class="footer-top">
                <div class="footer-grid">
                    <div class="footer-col footer-col-about">
                        <div class="footer-about-text">
                            جميع الحقوق محفوظة لإمارة منطقة المدينة المنورة &copy; ${new Date().getFullYear()}
                        </div>
                        <div class="footer-dev-text">
                            تنفيذ وتطوير: <span class="gold-text">إدارة الأنظمة والبرامج</span>
                        </div>
                    </div>
                    <div class="footer-col footer-col-support">
                        <h6 class="footer-col-title">الاتصال والدعم</h6>
                        <ul class="footer-links">
                            <li><a href="/pages/guide.html"><i class="bi bi-book" style="margin-left:6px;"></i>دليل الاستخدام</a></li>
                            <li><a href="/pages/feedback.html"><i class="bi bi-star" style="margin-left:6px;"></i>تقييم النظام</a></li>
                        </ul>
                    </div>
                    <div class="footer-col footer-col-social">
                        <h6 class="footer-col-title">التواصل الاجتماعي</h6>
                        <div class="footer-social">
                            <a href="#" title="انستقرام"><i class="bi bi-instagram"></i></a>
                            <a href="#" title="لينكدإن"><i class="bi bi-linkedin"></i></a>
                            <a href="#" title="منصة إكس"><i class="bi bi-twitter-x"></i></a>
                        </div>
                        <div style="margin-top:20px;">
                            <div style="font-size:12px;color:rgba(255,255,255,.5);margin-bottom:8px;">أدوات الإتاحة والوصول</div>
                            <div class="footer-acc-icons">
                                <button onclick="AppLayout.toggleHighContrast()" title="تباين الألوان"><i class="bi bi-eye"></i></button>
                                <button onclick="AppLayout.increaseFontSize()" title="تكبير الخط"><i class="bi bi-zoom-in"></i></button>
                                <button onclick="AppLayout.toggleAccessibility()" title="إمكانية الوصول"><i class="bi bi-universal-access-circle"></i></button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>`;
    }

    static toggleHighContrast() {
        document.body.classList.toggle('high-contrast');
    }
    static increaseFontSize() {
        const root = document.documentElement;
        const current = parseFloat(getComputedStyle(root).fontSize);
        if (current >= 22) { root.style.fontSize = '16px'; }
        else { root.style.fontSize = (current + 2) + 'px'; }
    }
    static toggleAccessibility() {
        document.body.classList.toggle('accessible-mode');
    }

    static getMenuItems(role) {
        const items = [];
        if (role === 'Manager' || role === 'UnitManager') {
            items.push({ icon: 'bi-speedometer2', text: 'لوحة القيادة', href: '/pages/dashboard.html', page: 'dashboard' });
        }
        if (role !== 'Staff') {
            items.push({ icon: 'bi-file-earmark-text', text: 'النماذج الجاهزة', href: '/pages/forms.html', page: 'forms' });
        }
        items.push({ icon: 'bi-inbox-fill', text: 'البريد الوارد', href: '/pages/inbox.html', page: 'inbox' });
        if (role !== 'Staff') {
            items.push({ icon: 'bi-send-fill', text: 'البريد الصادر', href: '/pages/outbox.html', page: 'outbox' });
        }
        if (role === 'Admin' || role === 'Manager' || role === 'UnitManager') {
            items.push({ icon: 'bi-people-fill', text: 'إدارة المستخدمين', href: '/pages/users.html', page: 'users' });
        }
        return items;
    }

    static setActiveSidebar() {
        const path = window.location.pathname;
        document.querySelectorAll('.sidebar-item').forEach(item => {
            if (path.includes(item.getAttribute('data-page'))) {
                item.classList.add('active');
            }
        });
    }
}

// ==========================================
// PAGINATION HELPER
// ==========================================
class Pagination {
    static render(containerId, totalItems, currentPage, itemsPerPage, onPageChange) {
        const totalPages = Math.ceil(totalItems / itemsPerPage);
        if (totalPages <= 1) return '';

        let html = '<nav><ul class="pagination justify-content-center">';
        html += `<li class="page-item ${currentPage === 1 ? 'disabled' : ''}">
                    <a class="page-link" href="#" onclick="event.preventDefault();${onPageChange}(${currentPage - 1})">السابق</a>
                 </li>`;

        for (let i = 1; i <= totalPages; i++) {
            html += `<li class="page-item ${i === currentPage ? 'active' : ''}">
                        <a class="page-link" href="#" onclick="event.preventDefault();${onPageChange}(${i})">${i}</a>
                     </li>`;
        }

        html += `<li class="page-item ${currentPage === totalPages ? 'disabled' : ''}">
                    <a class="page-link" href="#" onclick="event.preventDefault();${onPageChange}(${currentPage + 1})">التالي</a>
                 </li>`;
        html += '</ul></nav>';
        return html;
    }
}

// ==========================================
// PAGE INIT
// ==========================================
function initPage(allowedRoles = null) {
    DataManager.init();
    const user = AuthService.requireAuth(allowedRoles);
    if (!user) return null;
    AppLayout.render(user);
    return user;
}

// Offline detection - redirect to error page
window.addEventListener('offline', function() {
    if (!window.location.pathname.includes('error.html') && !window.location.pathname.includes('login.html')) {
        window.location.href = '/pages/error.html?code=offline';
    }
});

// Make everything globally available
window.APP_CONFIG = APP_CONFIG;
window.DataManager = DataManager;
window.AuthService = AuthService;
window.Utils = Utils;
window.Toast = Toast;
window.ModalHelper = ModalHelper;
window.AppLayout = AppLayout;
window.Pagination = Pagination;
window.FORM_ICONS = FORM_ICONS;
window.AD_DIRECTORY = AD_DIRECTORY;
window.DEFAULT_DEPARTMENTS = DEFAULT_DEPARTMENTS;
window.initPage = initPage;
window.getBasePath = getBasePath;
