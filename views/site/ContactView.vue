<template>
    <div>
        <PageHero
            title="聯絡與申請"
            lead="選一種情況，填一分鐘表單，或直接來信。通常 24 小時內回覆。"
        />

        <section class="pb-6">
            <v-container :max-width="1200" class="mx-auto px-6 px-md-16">
                <v-row>
                    <v-col
                        cols="12"
                        md="8"
                    >
                        <v-form
                            class="soft-card form"
                            novalidate
                            @submit.prevent="onSubmit"
                        >
                            <p class="eyebrow text-secondary mb-3">
                                你的情況
                            </p>
                            <v-radio-group
                                v-model="type"
                                class="mb-4"
                                hide-details
                            >
                                <v-radio
                                    v-for="option in typeOptions"
                                    :key="option.value"
                                    :value="option.value"
                                    :label="option.label"
                                    color="secondary"
                                />
                            </v-radio-group>

                            <v-row dense>
                                <v-col
                                    v-for="field in commonFields"
                                    :key="field.key"
                                    cols="12"
                                    sm="6"
                                >
                                    <v-select
                                        v-if="field.options"
                                        v-model="values[field.key]"
                                        :label="field.label"
                                        :items="field.options"
                                        :error-messages="errors[field.key]"
                                        variant="outlined"
                                    />
                                    <v-text-field
                                        v-else
                                        v-model="values[field.key]"
                                        :label="field.label"
                                        :type="field.type ?? 'text'"
                                        :error-messages="errors[field.key]"
                                        variant="outlined"
                                    />
                                </v-col>

                                <v-col
                                    v-for="field in typeFields"
                                    :key="field.key"
                                    cols="12"
                                    :sm="field.multiline ? 12 : 6"
                                >
                                    <v-select
                                        v-if="field.multiple"
                                        v-model="multiValues[field.key]"
                                        :label="field.label"
                                        :items="field.multiple"
                                        multiple
                                        chips
                                        variant="outlined"
                                    />
                                    <v-textarea
                                        v-else-if="field.multiline"
                                        v-model="values[field.key]"
                                        :label="field.label"
                                        :error-messages="errors[field.key]"
                                        rows="4"
                                        auto-grow
                                        variant="outlined"
                                    />
                                    <v-text-field
                                        v-else
                                        v-model="values[field.key]"
                                        :label="field.label"
                                        :error-messages="errors[field.key]"
                                        variant="outlined"
                                    />
                                </v-col>
                            </v-row>

                            <!-- honeypot：真人看不到也不會填，機器人填了就不送出 -->
                            <input
                                v-model="honeypot"
                                type="text"
                                name="website"
                                class="honeypot"
                                tabindex="-1"
                                autocomplete="off"
                                aria-hidden="true"
                            >

                            <v-alert
                                v-if="status === 'success'"
                                type="success"
                                variant="tonal"
                                class="mb-4"
                            >
                                已收到你的申請。{{ successNote }}
                            </v-alert>
                            <v-alert
                                v-if="status === 'error'"
                                type="error"
                                variant="tonal"
                                class="mb-4"
                            >
                                送出失敗，請稍後再試，或
                                <a :href="mailtoFallback">改用 Email 寄送</a>。
                            </v-alert>

                            <v-btn
                                type="submit"
                                color="secondary"
                                variant="flat"
                                size="large"
                                class="text-none mt-2"
                                :loading="status === 'sending'"
                                :disabled="status === 'sending'"
                            >
                                {{ submitLabel }}
                            </v-btn>
                            <p class="text-body-2 text-lightgrey mt-4 mb-0">
                                {{ nextStepNote }}申請內容只用於回覆與評估。
                            </p>
                        </v-form>
                    </v-col>

                    <v-col
                        cols="12"
                        md="4"
                    >
                        <aside class="side">
                            <h2 class="text-subtitle-1 font-weight-bold mb-2">
                                直接來信
                            </h2>
                            <p class="text-body-2 mb-6">
                                <a :href="directMailto">{{ contactInfo.email }}</a>
                            </p>

                            <h2 class="text-subtitle-1 font-weight-bold mb-2">
                                保密
                            </h2>
                            <p class="text-body-2 text-lightgrey mb-6">
                                申請內容只用於回覆與評估，可先簽保密約定再談細節。
                            </p>

                            <h2 class="text-subtitle-1 font-weight-bold mb-2">
                                還不想填表？
                            </h2>
                            <ul class="side-links">
                                <li>
                                    <NuxtLink :to="localePath('/health-check')">
                                        看健檢內容與範例報告
                                    </NuxtLink>
                                </li>
                                <li>
                                    <NuxtLink :to="localePath('/works')">
                                        看案例
                                    </NuxtLink>
                                </li>
                            </ul>
                        </aside>
                    </v-col>
                </v-row>
            </v-container>
        </section>
    </div>
</template>

<script setup lang="ts">
import { contactInfo } from '~/config/config';
import PageHero from '~/views/site/PageHero.vue';

type ContactType = 'health-check' | 'project' | 'other';

type Field = {
    key: string;
    label: string;
    required?: boolean;
    type?: string;
    options?: string[];
    multiple?: string[];
    multiline?: boolean;
};

const CONTACT_TYPES: readonly ContactType[] = [
    'health-check',
    'project',
    'other',
];

const isContactType = (value: unknown): value is ContactType => CONTACT_TYPES.includes(value as ContactType);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const localePath = useLocalePath();
const route = useRoute();

const typeOptions: { value: ContactType; label: string }[] = [
    {
        value: 'health-check', label: '申請企業流程健檢',
    },
    {
        value: 'project', label: '專案洽談',
    },
    {
        value: 'other', label: '其他',
    },
];

const commonFields: Field[] = [
    {
        key: 'name', label: '姓名', required: true,
    },
    {
        key: 'company', label: '公司', required: true,
    },
    {
        key: 'email', label: 'Email', required: true, type: 'email',
    },
    {
        key: 'size',
        label: '公司規模',
        options: [
            '1–20 人',
            '21–50 人',
            '51–200 人',
            '201 人以上',
        ],
    },
];

const fieldsByType: Record<ContactType, Field[]> = {
    // 申請只收 1 分鐘能填完的欄位；部門、時程與樣本清單，確認適合後再補
    'health-check': [
        {
            key: 'process', label: '最痛的一條流程（一句話）', required: true,
        }, {
            key: 'tools', label: '目前使用的工具', multiple: [
                'ERP',
                'Excel',
                'LINE',
                'Email',
                '其他',
            ],
        },
    ],
    'project': [
        {
            key: 'problem', label: '想解決的問題', required: true, multiline: true,
        },
        {
            key: 'systems', label: '現用系統',
        },
        {
            key: 'improve', label: '希望改善的流程',
        },
        {
            key: 'timeline', label: '預計時程',
        },
    ],
    'other': [
        {
            key: 'message', label: '想說的事', required: true, multiline: true,
        },
    ],
};

const MAIL_SUBJECTS: Record<ContactType, string> = {
    'health-check': '企業流程健檢申請',
    'project': '專案洽談',
    'other': '來信詢問',
};

const SUBMIT_LABELS: Record<ContactType, string> = {
    'health-check': '送出健檢申請',
    'project': '送出專案洽談',
    'other': '送出',
};

const type = ref<ContactType>('health-check');

// 靜態預渲染時沒有 query，須掛載後再讀 ?type= 預選項目
const applyQueryType = () => {
    const queryType = Array.isArray(route.query.type) ? route.query.type[0] : route.query.type;

    if (isContactType(queryType)) type.value = queryType;
};

onMounted(applyQueryType);
watch(() => route.query.type, applyQueryType);

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
// Web3Forms 的 access key 為 public key，可放在前端；由環境變數 NUXT_PUBLIC_WEB3FORMS_KEY 提供
const accessKey = useRuntimeConfig().public.web3formsKey;

type SubmitStatus = 'idle' | 'sending' | 'success' | 'error';

const status = ref<SubmitStatus>('idle');
const honeypot = ref('');

const values = reactive<Record<string, string>>({});
const multiValues = reactive<Record<string, string[]>>({});
const errors = reactive<Record<string, string>>({});

const clearErrors = () => {
    Object.keys(errors).forEach((key) => {
        errors[key] = '';
    });
};

const typeFields = computed(() => fieldsByType[type.value]);
const submitLabel = computed(() => SUBMIT_LABELS[type.value]);
const nextStepNote = computed(() => (type.value === 'health-check'
    ? '健檢申請會先約 20 分鐘適配確認，不適合會直說；部門、時程與樣本清單，確認適合後再補。'
    : ''));
const successNote = computed(() => (type.value === 'health-check'
    ? '通常 24 小時內回覆，並先約 20 分鐘適配確認。'
    : '通常 24 小時內回覆。'));

// 切換類型時清掉驗證訊息，避免殘留上一類的錯誤
watch(type, () => {
    clearErrors();
    status.value = 'idle';
});

const directMailto = computed(() => `mailto:${contactInfo.email}?subject=${encodeURIComponent(MAIL_SUBJECTS[type.value])}`);

const validate = (): boolean => {
    clearErrors();

    [...commonFields, ...typeFields.value].forEach((field) => {
        const value = (values[field.key] ?? '').trim();

        if (field.required && !value) {
            errors[field.key] = '必填';

            return;
        }

        if (field.type === 'email' && value && !EMAIL_PATTERN.test(value)) {
            errors[field.key] = 'Email 格式不正確';
        }
    });

    return Object.values(errors).every(message => !message);
};

const collectAnswers = (): Record<string, string> => Object.fromEntries(
    [...commonFields, ...typeFields.value].map(field => [
        field.label, field.multiple
            ? (multiValues[field.key] ?? []).join('、')
            : (values[field.key] ?? '').trim(),
    ]),
);

const buildBody = (): string => Object.entries(collectAnswers())
    .map(([label, value]) => `${label}：${value}`)
    .join('\n');

const mailtoFallback = computed(() => `mailto:${contactInfo.email}?subject=${encodeURIComponent(MAIL_SUBJECTS[type.value])}&body=${encodeURIComponent(buildBody())}`);

const resetForm = () => {
    Object.keys(values).forEach((key) => {
        values[key] = '';
    });
    Object.keys(multiValues).forEach((key) => {
        multiValues[key] = [];
    });
};

type Web3FormsResult = { success: boolean; message?: string };

const isWeb3FormsResult = (value: unknown): value is Web3FormsResult => typeof value === 'object'
    && value !== null
    && typeof (value as Record<string, unknown>).success === 'boolean';

const sendToWeb3Forms = async (): Promise<boolean> => {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json', 'Accept': 'application/json',
        },
        body: JSON.stringify({
            access_key: accessKey,
            subject: MAIL_SUBJECTS[type.value],
            from_name: (values.name ?? '').trim(),
            email: (values.email ?? '').trim(),
            ...collectAnswers(),
        }),
    });
    const result: unknown = await response.json();

    if (!isWeb3FormsResult(result)) {
        console.error('[contact] Unexpected Web3Forms response', result);

        return false;
    }
    if (!result.success) console.error('[contact] Web3Forms rejected the submission', result.message);

    return response.ok && result.success;
};

const onSubmit = async () => {
    if (!validate()) return;

    // 機器人填了 honeypot：假裝成功，不送出
    if (honeypot.value) {
        status.value = 'success';

        return;
    }

    // 未設定 key（例如本機開發）：退回開啟郵件程式
    if (!accessKey) {
        window.location.href = mailtoFallback.value;

        return;
    }

    status.value = 'sending';
    try {
        const ok = await sendToWeb3Forms();

        status.value = ok ? 'success' : 'error';
        if (ok) resetForm();
    } catch (error) {
        console.error('[contact] Failed to submit', error);
        status.value = 'error';
    }
};
</script>

<style scoped>
.honeypot {
    position: absolute;
    left: -9999px;
    width: 1px;
    height: 1px;
    opacity: 0;
}

.form {
    padding: 28px;
}

.side a,
.side-links a {
    color: rgb(var(--v-theme-secondary));
    font-weight: 600;
    text-decoration: none;
}

.side a:hover,
.side-links a:hover {
    text-decoration: underline;
}

.side-links {
    margin: 0;
    padding-left: 1.25em;
    line-height: 1.9;
}
</style>
