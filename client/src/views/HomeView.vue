<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { fetchHealth, type HealthResponse } from '../api/health';

const health = ref<HealthResponse | null>(null);
const loading = ref(true);
const errorMessage = ref('');

const statusLabel = computed(() => {
  if (!health.value) {
    return 'Unknown';
  }

  return health.value.status.toUpperCase();
});

const statusTone = computed(() => {
  if (errorMessage.value) {
    return 'danger';
  }

  if (loading.value) {
    return 'loading';
  }

  return health.value?.status === 'ok' ? 'success' : 'warning';
});

function formatTimestamp(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat('zh-CN', {
    dateStyle: 'medium',
    timeStyle: 'medium',
  }).format(date);
}

onMounted(async () => {
  try {
    health.value = await fetchHealth();
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'Unable to load health status.';
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <main class="page">
    <section class="shell">
      <div class="hero">
        <p class="eyebrow">US Platform</p>
        <h1>Health Status</h1>
        <p class="lede">
          A compact client scaffold that checks the backend health endpoint and surfaces the current
          service status.
        </p>
      </div>

      <section class="panel" :data-tone="statusTone">
        <div class="panel__header">
          <div>
            <p class="panel__label">Status</p>
            <h2>{{ loading ? 'Checking service...' : statusLabel }}</h2>
          </div>
          <span class="badge">{{ statusTone }}</span>
        </div>

        <div v-if="loading" class="state state--loading">Loading health data...</div>

        <div v-else-if="errorMessage" class="state state--error">
          <strong>Request failed.</strong>
          <span>{{ errorMessage }}</span>
        </div>

        <dl v-else class="details">
          <div>
            <dt>Service</dt>
            <dd>{{ health?.service }}</dd>
          </div>
          <div>
            <dt>Timestamp</dt>
            <dd>{{ health ? formatTimestamp(health.timestamp) : '-' }}</dd>
          </div>
          <div>
            <dt>Raw Status</dt>
            <dd>{{ health?.status }}</dd>
          </div>
        </dl>
      </section>
    </section>
  </main>
</template>

<style scoped>
:global(*) {
  box-sizing: border-box;
}

:global(body) {
  margin: 0;
  min-width: 320px;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background:
    radial-gradient(circle at top, rgba(76, 110, 245, 0.24), transparent 28%),
    linear-gradient(180deg, #0b1020 0%, #0f172a 100%);
  color: #e5eefb;
}

:global(a) {
  color: inherit;
}

.page {
  min-height: 100vh;
  padding: 48px 20px;
  display: grid;
  place-items: center;
}

.shell {
  width: min(960px, 100%);
  display: grid;
  gap: 24px;
}

.hero {
  max-width: 720px;
}

.eyebrow,
.panel__label {
  margin: 0 0 8px;
  text-transform: uppercase;
  letter-spacing: 0.18em;
  font-size: 0.75rem;
  color: #8ea2c6;
}

h1,
h2,
p {
  margin: 0;
}

h1 {
  font-size: clamp(2.6rem, 5vw, 4.5rem);
  line-height: 0.95;
  letter-spacing: -0.05em;
}

.lede {
  margin-top: 16px;
  max-width: 58ch;
  font-size: 1.05rem;
  line-height: 1.7;
  color: #bfd0ec;
}

.panel {
  border: 1px solid rgba(148, 163, 184, 0.2);
  border-radius: 28px;
  padding: 28px;
  background: rgba(8, 15, 32, 0.78);
  backdrop-filter: blur(20px);
  box-shadow: 0 30px 80px rgba(2, 6, 23, 0.45);
}

.panel__header {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: flex-start;
  margin-bottom: 24px;
}

.badge {
  border-radius: 999px;
  padding: 8px 12px;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  background: rgba(255, 255, 255, 0.08);
  color: #d6e2f5;
}

.panel[data-tone='success'] .badge {
  background: rgba(34, 197, 94, 0.18);
  color: #84f4b0;
}

.panel[data-tone='warning'] .badge {
  background: rgba(245, 158, 11, 0.18);
  color: #ffd38a;
}

.panel[data-tone='danger'] .badge {
  background: rgba(239, 68, 68, 0.18);
  color: #ffb4b4;
}

.panel h2 {
  font-size: clamp(1.6rem, 3vw, 2.2rem);
  line-height: 1.15;
}

.state {
  border-radius: 20px;
  padding: 18px 20px;
  border: 1px solid rgba(148, 163, 184, 0.16);
  background: rgba(255, 255, 255, 0.03);
}

.state--loading {
  color: #d2def4;
}

.state--error {
  display: grid;
  gap: 8px;
  color: #ffd5d5;
}

.details {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin: 0;
}

.details div {
  border-radius: 20px;
  padding: 18px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(148, 163, 184, 0.14);
}

dt {
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: #8ea2c6;
}

dd {
  margin: 10px 0 0;
  font-size: 1.05rem;
  color: #f8fbff;
  word-break: break-word;
}

@media (max-width: 720px) {
  .page {
    padding: 24px 16px;
  }

  .panel {
    padding: 20px;
  }

  .panel__header {
    flex-direction: column;
  }

  .details {
    grid-template-columns: 1fr;
  }
}
</style>
