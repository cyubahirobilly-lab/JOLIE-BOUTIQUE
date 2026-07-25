import { createRouter, createWebHistory } from 'vue-router';
import LoginPage from '../pages/LoginPage.vue';
import DashboardPage from '../pages/DashboardPage.vue';
import ProductsPage from '../pages/ProductsPage.vue';
import InventoryPage from '../pages/InventoryPage.vue';
import POSPage from '../pages/POSPage.vue';
import CustomersPage from '../pages/CustomersPage.vue';
import SuppliersPage from '../pages/SuppliersPage.vue';
import EmployeesPage from '../pages/EmployeesPage.vue';
import OrdersPage from '../pages/OrdersPage.vue';
import ReportsPage from '../pages/ReportsPage.vue';
import NotificationsPage from '../pages/NotificationsPage.vue';
import SettingsPage from '../pages/SettingsPage.vue';
import ProfilePage from '../pages/ProfilePage.vue';
import EmployeeDashboardPage from '../pages/EmployeeDashboardPage.vue';

const routes = [
  { path: '/', component: LoginPage },
  { path: '/login', component: LoginPage },
  { path: '/dashboard', component: DashboardPage },
  { path: '/products', component: ProductsPage },
  { path: '/inventory', component: InventoryPage },
  { path: '/pos', component: POSPage },
  { path: '/customers', component: CustomersPage },
  { path: '/suppliers', component: SuppliersPage },
  { path: '/employees', component: EmployeesPage },
  { path: '/orders', component: OrdersPage },
  { path: '/reports', component: ReportsPage },
  { path: '/notifications', component: NotificationsPage },
  { path: '/settings', component: SettingsPage },
  { path: '/profile', component: ProfilePage },
  { path: '/employee-dashboard', component: EmployeeDashboardPage },
];

const router = createRouter({ history: createWebHistory(), routes });

export default router;