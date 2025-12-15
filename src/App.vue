<template>
  <div class="bg-white">
    <nav class="navbar navbar-white bg-white border-bottom px-5" style="padding: 15px;" v-if="isLogin">
      <span class="navbar-logo fw-semibold fs-3">ClickNext</span>
      <button class="btn btn-secondary btn-sm px-3" @click="logOutBtn">
        Logout
      </button>
    </nav>

    <div class="d-flex min-vh-100" v-if="isLogin">
      <div class="bg-white border-end p-3" style="width:250px">
        <button class="btn btn-secondary w-100 mb-5 fs-6 " style="height: 60px;" @click="router.push('/home')">
          Deposit / Withdraw
        </button>
        <button class="btn btn-secondary w-100 fs-6 " style="height: 60px;" @click="router.push('/transactions')">
          Transactions
        </button>
      </div>
      <div class="flex-grow-1 p-4">
        <router-view />
      </div>
    </div>
    <router-view v-if="!isLogin" />
  </div>

</template>

<script setup>
import { onMounted, ref } from 'vue';
import { getAuth, onAuthStateChanged, signOut } from 'firebase/auth';
import { useRouter } from 'vue-router';


const router = useRouter();
const isLogin = ref(false);

let auth;
onMounted(() => {
  auth = getAuth();
  onAuthStateChanged(auth, (user) => {
    if (user) {
      isLogin.value = true;
    } else {
      isLogin.value = false;
    }
  });
});

const logOutBtn = () => {
  signOut(auth).then(() => {
    router.push('/login');
  })
};

</script>

<style scoped>
  
</style>
