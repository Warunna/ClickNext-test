<template>
    <p>ประวัติรายการฝากถอน</p>
    <div>
        <table class="table table">
            <thead>
                <tr class="gap-2 justify-content-center">
                    <th>Datetime</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Email</th>
                    <th>Action</th>
                </tr>
            </thead>

            <tbody>
                <tr v-for="transaction in getAllTransactions" :key="transaction.id">
                    <td>
                        {{ simplifyDateTime }}
                    </td>
                    <td>
                        {{ transaction.name }}
                    </td>
                    <td>
                        {{ transaction.type }}
                    </td>
                    <td>
                        {{ transaction.email }}
                    </td>
                    <td>
                        <div class="d-flex gap-2 text-start">
                            <button class="btn btn-dark w-30" @click="editTransaction(transaction)">Edit</button>
                            <button class="btn btn-dark w-30" @click="deleteTransaction(transaction.id)">Delete</button>
                        </div>
                    </td>
                </tr>
            </tbody>
        </table>
        <div v-if="isEditing">
            <div class="modal-backdrop fade show"></div>

            <div class="modal fade show d-block" tabindex="-1" role="dialog" aria-modal="true">
                <div class="modal-dialog modal-dialog-centered" role="document">
                    <div class="modal-content">

                        <div class="modal-header">
                            <p class="modal-title mb-0">แก้ไขจำนวนเงินฝาก</p>
                            <button class="btn-close" @click="cancelEdit"></button>
                        </div>

                        <div class="modal-body">
                            <p class="text-muted mb-2">ของวันที่ จากอีเมล</p>

                            <label class="form-label">
                                จำนวนเงิน <span class="text-danger">*</span>
                            </label>
                            <input type="number" class="form-control" v-model="editedAmount" />
                        </div>

                        <div class="modal-footer">
                            <div class="d-flex flex-row gap-2 w-100">
                                <button class="btn btn-dark w-50" @click="saveEdit">ยืนยัน</button>
                                <button class="btn btn-outline-secondary w-50" @click="cancelEdit">ยกเลิก</button>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

        </div>
    </div>

</template>

<script>

import { mapActions, mapGetters } from 'vuex';

const simplifyDateTime = new Intl.DateTimeFormat('th-TH', {
    dateStyle: 'short',
    timeStyle: 'full',
}).format;


export default {
    computed: {
        ...mapGetters(['getAllTransactions'])
    },
    data() {
        return {
            newTransactionAmount: '',
            isEditing: false,
            editedAmount: '',
            editedTransactionId: null,
        };
    },
    methods: {
        ...mapActions(
            [
                'addTransaction', 'updateTransaction', 'deleteTransaction'
            ]
        ),
        addNewTransaction() {
            const newTransaction = {
                id: Date.now(),
                name: this.newTransactionAmount.trim(),
            };
            this.addTransaction(newTransaction);
            this.newTransactionAmount = '';
        },
        editTransaction(transaction) {
            this.isEditing = true;
            this.editedTransactionId = transaction.id;
            this.editedAmount = transaction.name;
        },
        saveEdit() {
            const newAmount = String(this.editedAmount ?? '').trim();
            if (newAmount !== '') {
                const updatedTransaction = {
                    id: this.editedTransactionId,
                    name: newAmount,
                };
                this.updateTransaction(updatedTransaction);
                this.isEditing = false;
                this.editedAmount = '';
                this.editedTransactionId = null;
            }
        },
        cancelEdit() {
            this.isEditing = false;
            this.editedAmount = '';
            this.editedTransactionId = null;
        },

    }
}
</script>

<style></style>