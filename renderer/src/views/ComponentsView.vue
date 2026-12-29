<script setup lang="ts">
import {
  mdiAccountMultipleOutline,
  mdiAccountOutline,
  mdiBellOutline,
  mdiCogOutline,
  mdiDeleteOutline,
  mdiDotsVertical,
  mdiDownload,
  mdiFolderOpenOutline,
  mdiPlay,
  mdiPlus,
  mdiStar,
  mdiStarOutline,
} from "@mdi/js";
import {
  COLOR_ROLES,
  colorVar,
  RioBaselineAssistChip,
  RioBadge,
  RioButton,
  RioButtonGroup,
  RioCard,
  RioCardActions,
  RioCardContent,
  RioCardHeader,
  RioChipSet,
  RioCheckbox,
  RioCircularProgress,
  RioDatePicker,
  RioDialog,
  RioFilterChip,
  RioIcon,
  RioIconButton,
  RioInputChip,
  RioLinearProgress,
  RioList,
  RioListItem,
  RioLoadingIndicator,
  RioRadio,
  RioRadioGroup,
  RioRangeSlider,
  RioSelect,
  RioSelectOption,
  RioSlider,
  RioBaselineSuggestionChip,
  RioSwitch,
  RioTab,
  RioTabGroup,
  RioTabPanel,
  RioTabs,
  RioTextField,
  RioThemeProvider,
  RioTimeInput,
  RioTimeScroll,
  RioTooltip,
  useSnackbar,
} from "@rio-m3e/vue";
import { computed, ref } from "vue";

// Every Rio component the app may use, in fixed states, for comparing screenshots between
// changes. `?theme=light` or `?theme=dark` pins the color scheme.
const pinned = new URLSearchParams(location.search).get("theme");
const scheme = ref<"system" | "light" | "dark">(
  pinned === "light" || pinned === "dark" ? pinned : "system",
);
const theme = computed(() => ({
  colorScheme: scheme.value === "system" ? undefined : scheme.value,
}));

const svg = (path: string) => ({ type: "svg", path }) as const;

const swatches = COLOR_ROLES.map((role) => {
  const variable = colorVar(role);
  return { role, variable, name: variable.replace("--rio-color-", "") };
});

const buttonVariants = [
  "filled",
  "tonal",
  "outlined",
  "elevated",
  "text",
] as const;
const buttonSizes = ["xsmall", "small", "medium", "large", "xlarge"] as const;
const iconButtonVariants = ["filled", "tonal", "outlined", "standard"] as const;

const favorite = ref(true);
const channel = ref<"release" | "snapshot" | "beta">("release");

const autoUpdate = ref(true);
const showSnapshots = ref(false);
const openLog = ref(true);
const closeAfterLaunch = ref(false);
const afterLaunch = ref<"keep" | "minimize" | "close">("minimize");
const renderDistance = ref(12);
const memory = ref<[number, number]>([2, 8]);

const loaders = ref<string[]>(["fabric"]);
const mods = ref(["Sodium", "Iris", "Mod Menu"]);

const profileName = ref("기본");
const javaPath = ref("");
const jvmArgs = ref("-Xmx8G -XX:+Foo");
const version = ref("1.21.4");

const profile = ref("default");
const tab = ref("installed");

const snackbar = useSnackbar();
function notifyDownloaded() {
  void snackbar.show({
    message: "1.21.4 다운로드를 마쳤습니다",
    action: "폴더 열기",
  });
}

const saveOpen = ref(false);
const deleteOpen = ref(false);
const noticeOpen = ref(false);

// A past date, so the calendar never highlights today.
const backupDate = ref<string | undefined>("2026-03-15");
const backupTime = ref<string | undefined>("09:30");
</script>

<template>
  <RioThemeProvider :theme>
    <div class="page">
      <header class="page__header">
        <h1 class="page__title">컴포넌트</h1>
        <RioButtonGroup
          v-model="scheme"
          variant="connected"
          selection="single"
          required
          aria-label="색 구성"
        >
          <RioButton value="system">시스템</RioButton>
          <RioButton value="light">라이트</RioButton>
          <RioButton value="dark">다크</RioButton>
        </RioButtonGroup>
      </header>

      <section>
        <h2>색 역할</h2>
        <div class="swatches">
          <div v-for="swatch in swatches" :key="swatch.role" class="swatch">
            <div
              class="swatch__color"
              :style="{ background: `var(${swatch.variable})` }"
            />
            <span class="swatch__name">{{ swatch.name }}</span>
          </div>
        </div>
      </section>

      <section>
        <h2>버튼</h2>
        <div class="row">
          <RioButton v-for="variant in buttonVariants" :key="variant" :variant>
            {{ variant }}
          </RioButton>
          <RioButton color="error">삭제</RioButton>
          <RioButton disabled>비활성</RioButton>
        </div>
        <div class="row">
          <RioButton v-for="size in buttonSizes" :key="size" :size>
            <template #icon><RioIcon :icon="svg(mdiPlay)" /></template>
            {{ size }}
          </RioButton>
        </div>
        <div class="row">
          <RioIconButton
            v-for="variant in iconButtonVariants"
            :key="variant"
            :variant
            :label="`새 인스턴스 (${variant})`"
          >
            <RioIcon :icon="svg(mdiPlus)" />
          </RioIconButton>
          <RioIconButton
            v-model="favorite"
            label="즐겨찾기"
            variant="standard"
            toggle
          >
            <RioIcon :icon="svg(mdiStarOutline)" />
            <template #selected-icon><RioIcon :icon="svg(mdiStar)" /></template>
          </RioIconButton>
        </div>
        <div class="row">
          <RioButtonGroup
            v-model="channel"
            variant="connected"
            selection="single"
            required
            aria-label="채널"
          >
            <RioButton value="release">릴리스</RioButton>
            <RioButton value="snapshot">스냅샷</RioButton>
            <RioButton value="beta">베타</RioButton>
          </RioButtonGroup>
        </div>
      </section>

      <section>
        <h2>선택</h2>
        <div class="row">
          <label class="control"
            ><RioSwitch v-model="autoUpdate" />자동 업데이트</label
          >
          <label class="control"
            ><RioSwitch v-model="showSnapshots" />스냅샷 표시</label
          >
          <label class="control"><RioSwitch disabled />비활성</label>
          <label class="control"
            ><RioSwitch disabled :model-value="true" />비활성 켜짐</label
          >
        </div>
        <div class="row">
          <label class="control"
            ><RioCheckbox v-model="openLog" />로그 창 열기</label
          >
          <label class="control">
            <RioCheckbox v-model="closeAfterLaunch" />실행 후 런처 닫기
          </label>
          <label class="control"><RioCheckbox indeterminate />일부 선택</label>
          <label class="control"><RioCheckbox error />오류</label>
        </div>
        <RioRadioGroup
          v-model="afterLaunch"
          label="게임을 실행한 뒤"
          class="radios"
        >
          <label class="control"><RioRadio value="keep" />런처 유지</label>
          <label class="control"><RioRadio value="minimize" />최소화</label>
          <label class="control"><RioRadio value="close" />닫기</label>
        </RioRadioGroup>
        <div class="sliders">
          <div class="field">
            <label for="render-distance" class="field__label">렌더 거리</label>
            <RioSlider
              id="render-distance"
              v-model="renderDistance"
              :min="2"
              :max="32"
              value-indicator
            />
          </div>
          <div class="field">
            <span id="memory-label" class="field__label">
              메모리 {{ memory[0] }}–{{ memory[1] }} GB
            </span>
            <RioRangeSlider
              v-model="memory"
              :min="1"
              :max="16"
              stops
              value-indicator
              :format="(value) => `${value} GB`"
              aria-labelledby="memory-label"
            />
          </div>
        </div>
      </section>

      <section>
        <h2>칩, 배지</h2>
        <div class="row">
          <RioChipSet
            v-model="loaders"
            selection="multiple"
            aria-label="모드 로더"
          >
            <RioFilterChip value="fabric">Fabric</RioFilterChip>
            <RioFilterChip value="forge">Forge</RioFilterChip>
            <RioFilterChip value="neoforge">NeoForge</RioFilterChip>
            <RioFilterChip value="quilt">Quilt</RioFilterChip>
          </RioChipSet>
        </div>
        <div class="row">
          <RioChipSet aria-label="빠른 작업">
            <RioBaselineAssistChip>
              <template #icon
                ><RioIcon :icon="svg(mdiFolderOpenOutline)"
              /></template>
              게임 폴더 열기
            </RioBaselineAssistChip>
            <RioBaselineAssistChip elevated>
              <template #icon><RioIcon :icon="svg(mdiDownload)" /></template>
              업데이트 확인
            </RioBaselineAssistChip>
          </RioChipSet>
          <RioChipSet aria-label="추천 버전">
            <RioBaselineSuggestionChip>1.21.4</RioBaselineSuggestionChip>
            <RioBaselineSuggestionChip>1.20.1</RioBaselineSuggestionChip>
          </RioChipSet>
          <RioChipSet aria-label="설치한 모드">
            <RioInputChip
              v-for="mod in mods"
              :key="mod"
              @remove="mods = mods.filter((name) => name !== mod)"
            >
              {{ mod }}
            </RioInputChip>
          </RioChipSet>
        </div>
        <div class="row row--badges">
          <RioBadge :value="3"
            ><RioIcon :icon="svg(mdiBellOutline)"
          /></RioBadge>
          <RioBadge :value="1000"
            ><RioIcon :icon="svg(mdiBellOutline)"
          /></RioBadge>
          <RioBadge><RioIcon :icon="svg(mdiBellOutline)" /></RioBadge>
          <span class="control">새 버전 <RioBadge value="NEW" /></span>
        </div>
      </section>

      <section>
        <h2>입력 필드</h2>
        <div class="row row--top">
          <RioTextField
            v-model="profileName"
            label="프로필 이름"
            class="w-field"
          />
          <RioTextField
            v-model="javaPath"
            variant="outlined"
            label="자바 경로"
            supporting-text="비워 두면 번들 자바를 씁니다"
            class="w-field"
          />
          <RioTextField
            v-model="jvmArgs"
            label="JVM 인수"
            error
            error-text="알 수 없는 옵션: -XX:+Foo"
            class="w-field"
          />
        </div>
        <div class="row row--top">
          <RioSelect v-model="version" label="게임 버전" class="w-field">
            <RioSelectOption value="1.21.4" label="1.21.4" />
            <RioSelectOption value="1.21.1" label="1.21.1" />
            <RioSelectOption value="1.20.1" label="1.20.1" />
            <RioSelectOption value="1.12.2" label="1.12.2" disabled />
          </RioSelect>
          <RioSelect
            v-model="version"
            variant="outlined"
            label="게임 버전"
            class="w-field"
          >
            <RioSelectOption value="1.21.4" label="1.21.4" />
            <RioSelectOption value="1.21.1" label="1.21.1" />
            <RioSelectOption value="1.20.1" label="1.20.1" />
          </RioSelect>
        </div>
      </section>

      <section>
        <h2>진행 표시</h2>
        <div class="progress">
          <RioLinearProgress :value="0.62" aria-label="1.21.4 다운로드" />
          <RioLinearProgress wavy :value="0.62" aria-label="1.21.4 다운로드" />
          <RioLinearProgress aria-label="버전 목록 불러오는 중" />
        </div>
        <div class="row">
          <RioCircularProgress :value="0.62" aria-label="에셋 확인" />
          <RioCircularProgress wavy :value="0.62" aria-label="에셋 확인" />
          <RioCircularProgress aria-label="로그인 중" />
          <RioLoadingIndicator aria-label="불러오는 중" />
          <RioLoadingIndicator contained aria-label="새로 고치는 중" />
        </div>
      </section>

      <section>
        <h2>카드, 목록, 탭</h2>
        <div class="row row--top">
          <RioCard variant="outlined" class="w-card">
            <RioCardHeader
              headline="1.21.4"
              subhead="릴리스 · Fabric"
              :heading-level="3"
            >
              <template #trailing>
                <RioIconButton label="더 보기" variant="standard">
                  <RioIcon :icon="svg(mdiDotsVertical)" />
                </RioIconButton>
              </template>
            </RioCardHeader>
            <RioCardContent>모드 12개 · 마지막 실행 3일 전</RioCardContent>
            <RioCardActions>
              <RioButton variant="text">폴더</RioButton>
              <RioButton>
                <template #icon><RioIcon :icon="svg(mdiPlay)" /></template>
                실행
              </RioButton>
            </RioCardActions>
          </RioCard>
          <RioCard variant="filled" class="w-card">
            <RioCardHeader
              headline="1.20.1"
              subhead="릴리스 · Forge"
              :heading-level="3"
            />
            <RioCardContent>모드 87개 · 한 번도 실행하지 않음</RioCardContent>
          </RioCard>
          <RioList
            v-model="profile"
            selection="single"
            required
            label="프로필"
            class="w-card"
          >
            <RioListItem value="default">
              <template #leading
                ><RioIcon :icon="svg(mdiAccountOutline)"
              /></template>
              기본
              <template #supporting>1.21.4 · Fabric</template>
            </RioListItem>
            <RioListItem value="modded">
              <template #leading
                ><RioIcon :icon="svg(mdiAccountMultipleOutline)"
              /></template>
              모드팩
              <template #supporting>1.20.1 · Forge</template>
            </RioListItem>
            <RioListItem value="vanilla" disabled>
              <template #leading
                ><RioIcon :icon="svg(mdiAccountOutline)"
              /></template>
              바닐라
              <template #supporting>설치되지 않음</template>
            </RioListItem>
          </RioList>
        </div>
        <RioTabGroup v-model="tab">
          <RioTabs label="인스턴스 내용">
            <RioTab value="installed" label="설치됨" />
            <RioTab value="mods" label="모드" :badge="3" />
            <RioTab value="resource-packs" label="리소스팩" />
            <RioTab value="worlds" label="월드" disabled />
          </RioTabs>
          <RioTabPanel value="installed" class="tab-panel"
            >설치된 버전 2개</RioTabPanel
          >
          <RioTabPanel value="mods" class="tab-panel"
            >업데이트할 모드 3개</RioTabPanel
          >
          <RioTabPanel value="resource-packs" class="tab-panel"
            >리소스팩 없음</RioTabPanel
          >
          <RioTabPanel value="worlds" class="tab-panel">월드 없음</RioTabPanel>
        </RioTabGroup>
      </section>

      <section>
        <h2>오버레이</h2>
        <p class="hint">
          툴팁은 가리키거나 포커스해서, 스낵바와 다이얼로그는 눌러서 확인
        </p>
        <div class="row">
          <RioTooltip text="설정">
            <RioIconButton label="설정" variant="standard">
              <RioIcon :icon="svg(mdiCogOutline)" />
            </RioIconButton>
          </RioTooltip>
          <RioTooltip variant="rich" subhead="자동 백업">
            <RioButton variant="outlined">백업</RioButton>
            <template #content
              >월드를 실행할 때마다 백업을 하나 남깁니다.</template
            >
            <template #actions
              ><RioButton variant="text">설정 열기</RioButton></template
            >
          </RioTooltip>
          <RioButton variant="tonal" @click="notifyDownloaded"
            >스낵바</RioButton
          >
        </div>
        <div class="row">
          <RioButton variant="tonal" @click="saveOpen = true">기본</RioButton>
          <RioButton variant="tonal" @click="deleteOpen = true"
            >아이콘</RioButton
          >
          <RioButton variant="tonal" @click="noticeOpen = true"
            >긴 본문</RioButton
          >
        </div>

        <RioDialog v-model:open="saveOpen" headline="프로필을 저장할까요?">
          저장하면 다음 실행부터 이 메모리와 JVM 인수를 씁니다.
          <template #actions>
            <RioButton variant="text" @click="saveOpen = false">취소</RioButton>
            <RioButton variant="text" @click="saveOpen = false">저장</RioButton>
          </template>
        </RioDialog>
        <RioDialog v-model:open="deleteOpen" headline="인스턴스를 삭제할까요?">
          <template #icon><RioIcon :icon="svg(mdiDeleteOutline)" /></template>
          1.20.1 인스턴스의 월드와 모드가 모두 지워집니다. 되돌릴 수 없습니다.
          <template #actions>
            <RioButton variant="text" @click="deleteOpen = false"
              >취소</RioButton
            >
            <RioButton variant="text" @click="deleteOpen = false"
              >삭제</RioButton
            >
          </template>
        </RioDialog>
        <RioDialog v-model:open="noticeOpen" headline="개인정보 안내">
          <p v-for="n in 12" :key="n" class="dialog-paragraph">
            {{ n }}. Nozomi는 계정 정보를 이 기기에만 저장하며, 다른 서비스나
            서버로 보내지 않습니다. 로그인 토큰은 운영체제의 보안 저장소에
            암호화해 보관합니다.
          </p>
          <template #actions>
            <RioButton variant="text" @click="noticeOpen = false"
              >닫기</RioButton
            >
          </template>
        </RioDialog>
      </section>

      <section>
        <h2>날짜, 시간</h2>
        <div class="row row--top">
          <RioDatePicker
            v-model="backupDate"
            label="백업 날짜"
            class="w-field"
          />
          <RioTimeInput v-model="backupTime" />
          <RioTimeScroll v-model="backupTime" />
        </div>
      </section>
    </div>
  </RioThemeProvider>
</template>

<style scoped>
/* The provider draws no background, so a pinned scheme needs the page's own. */
.page {
  display: flex;
  flex-direction: column;
  gap: 32px;
  min-height: 100%;
  padding: 24px;
  background: var(--rio-color-surface);
  color: var(--rio-color-on-surface);
}

.page__header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.page__title {
  margin: 0;
  font: var(--rio-typescale-headline-small);
  letter-spacing: var(--rio-typescale-headline-small-tracking);
}

h2 {
  margin: 0 0 12px;
  font: var(--rio-typescale-title-medium);
  letter-spacing: var(--rio-typescale-title-medium-tracking);
}

.hint {
  margin: -4px 0 12px;
  color: var(--rio-color-on-surface-variant);
  font: var(--rio-typescale-body-small);
  letter-spacing: var(--rio-typescale-body-small-tracking);
}

.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
}

.row--top {
  align-items: flex-start;
}

/* Room for large badges, which reach past their icon. */
.row--badges {
  gap: 32px;
}

.control {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.radios {
  margin-bottom: 16px;
}

.swatches {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 8px;
}

.swatch {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.swatch__color {
  height: 40px;
  border-radius: 8px;
  outline: 1px solid var(--rio-color-outline-variant);
}

.swatch__name {
  font: var(--rio-typescale-label-small);
  letter-spacing: var(--rio-typescale-label-small-tracking);
}

.sliders {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
  /* Room for the value indicator, which rises above the handle. */
  padding-top: 32px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.field__label {
  font: var(--rio-typescale-label-large);
  letter-spacing: var(--rio-typescale-label-large-tracking);
}

.progress {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 480px;
  margin-bottom: 16px;
}

.w-field {
  inline-size: 280px;
}

.w-card {
  inline-size: 320px;
}

.tab-panel {
  padding: 16px 0;
}

.dialog-paragraph {
  margin: 0 0 16px;
}
</style>
