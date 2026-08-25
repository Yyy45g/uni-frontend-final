import { Injectable } from '@angular/core';

export type Lang = 'en' | 'ar';

const translations: Record<Lang, Record<string, string>> = {
  en: {
    addStudent: 'Add Student',
    searchPlaceholder: 'Search by name or email...',
    id: 'ID',
    name: 'Name',
    email: 'Email',
    level: 'Level',
    grade: 'Grade',
    actions: 'Actions',
    edit: 'Edit',
    delete: 'Delete',
    save: 'Save',
    update: 'Update',
    cancel: 'Cancel',
    noStudents: 'No students found.',
    total: 'Total',
    students: 'student(s)',
    previous: 'Previous',
    next: 'Next'
  },
  ar: {
    addStudent: 'إضافة طالب',
    searchPlaceholder: 'ابحث بالاسم أو الإيميل...',
    id: 'الرقم',
    name: 'الاسم',
    email: 'الإيميل',
    level: 'المستوى',
    grade: 'الدرجة',
    actions: 'إجراءات',
    edit: 'تعديل',
    delete: 'حذف',
    save: 'حفظ',
    update: 'تحديث',
    cancel: 'إلغاء',
    noStudents: 'لا يوجد طلاب.',
    total: 'الإجمالي',
    students: 'طالب',
    previous: 'السابق',
    next: 'التالي'
  }
};

@Injectable({ providedIn: 'root' })
export class TranslationService {
  currentLang: Lang = 'en';

  t(key: string): string {
    return translations[this.currentLang][key] ?? key;
  }

  setLang(lang: Lang): void {
    this.currentLang = lang;
  }

  toggle(): void {
    this.currentLang = this.currentLang === 'en' ? 'ar' : 'en';
  }
}