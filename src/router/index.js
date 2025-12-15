import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import HomeView from '../views/HomeView.vue'
import TransactionsHistoryView from '../views/TransactionHistoryView.vue'
import { getAuth, onAuthStateChanged} from 'firebase/auth';

const router = createRouter({
  history: createWebHistory(),
  routes: [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView
  },
  {
    path: '/home',
    name: 'home',
    component: HomeView,
    meta: { requiresAuth: true }
  },
  {
    path: '/transactions',
    name: 'transactions',
    component: TransactionsHistoryView,
    meta: { requiresAuth: true }
  }

]});

const getCurrentUser = () => {
  return new Promise((resolve, reject) => {
    const removeListener = onAuthStateChanged(
      getAuth(),
      (user) => {
        removeListener();
        resolve(user);
      },
      reject
    );
  });
};

router.beforeEach(async(to, from, next) => {
  if (to.matched.some(record => record.meta.requiresAuth)) {
    if (await getCurrentUser() ) {
      next();
    } else {
      next('/login');
    } 
  } else {
    next();
  } 
});

export default router
