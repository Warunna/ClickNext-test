<template>
  <div class="min-vh-100 d-flex justify-content-center align-items-center bg-white">
    <div class="w-50 text-center" style="max-width: 200px;">

      <div class="mb-3 text-start">
        <label class="form-label">
          Email *
        </label>
        <input type="text" class="form-control" placeholder="Email" v-model="email" />
      </div>

      <div class="mb-3 text-start">
        <label class="form-label">
          Password *
        </label>
        <input type="password" class="form-control" placeholder="Password" v-model="password" />
      </div>
      <div v-if="errorMsg" class="text-danger small " style="padding-bottom: 10px;">
        {{ errorMsg }}
      </div>
      <button class="btn btn-dark w-100" @click="login">Login</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';
import { useRouter } from 'vue-router';

const email = ref('');
const password = ref('');
const errorMsg = ref();
const router = useRouter();

const login = () => {
  errorMsg.value = '';
  if (!email.value && !password.value) {
    errorMsg.value = 'Please enter email and password.';
    return;
  }
  if (!email.value) {
    errorMsg.value = 'Email is required.';
    return;
  }
  if (!password.value) {
    errorMsg.value = 'Password is required.';
    return;
  }
  const auth = getAuth();
  signInWithEmailAndPassword(auth, email.value, password.value)
    .then(() => {
      router.push('/home');
    })
    .catch((error) => {
      if (error.code === 'auth/invalid-email') {
        errorMsg.value = 'Invalid email.';
      } else if (error.code === 'auth/wrong-password') {
        errorMsg.value = 'Incorrect password.';
      } else if (error.code === 'auth/user-not-found') {
        errorMsg.value = 'No user with this email.';
      } else {
        errorMsg.value = 'Login failed. Please try again.';
      }
    });
}

</script>

<style></style>