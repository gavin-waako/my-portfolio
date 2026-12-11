// Set href to the paper link.
export interface Publication {
  title: string;
  venue: string;
  authors: string;
  href: string;
}

export const publications: Publication[] = [
  {
    title: 'A Java-Based Order Management System for a Local Cafe',
    venue: 'Class Project, CS200 Java Programming II. Submitted as Class Assignment (May 2026)',
    authors: 'Gavin G. Waako',
    href: '/papers/A_Java_Based_Order_Management_System_for_a_Local_Cafe.pdf',
  },
  {
    title: 'Hash Maps and BFS for 2D Game Development using Java',
    venue: 'Class Project, CS208 Data Structures & Algorithms. Submitted as Class Assignment (November 2026)',
    authors: 'Gavin G. Waako',
    href: '/papers/Hash_Maps_and_BFS_for_2D_Game_Development_using_Java.pdf',
  }
];
