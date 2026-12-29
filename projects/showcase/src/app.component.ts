import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  FluentAccordionComponent,
  FluentAccordionItemComponent,
  FluentAvatarComponent,
  FluentAvatarGroupComponent,
  FluentBadgeComponent,
  FluentBreadcrumbComponent,
  FluentButtonComponent,
  FluentCardComponent,
  FluentCarouselComponent,
  FluentCheckboxComponent,
  FluentComboboxComponent,
  FluentDialogComponent,
  FluentDividerComponent,
  FluentDrawerComponent,
  FluentDropdownComponent,
  FluentFieldComponent,
  FluentIconComponent,
  FluentImageComponent,
  FluentInfoLabelComponent,
  FluentInputComponent,
  FluentLabelComponent,
  FluentLinkComponent,
  FluentListComponent,
  FluentListItemComponent,
  FluentMenuComponent,
  FluentMessageBarComponent,
  FluentNavComponent,
  FluentOption,
  FluentPersonaComponent,
  FluentPopoverComponent,
  FluentProgressBarComponent,
  FluentProviderDirective,
  FluentRadioGroupComponent,
  FluentRatingComponent,
  FluentSearchboxComponent,
  FluentSelectComponent,
  FluentSkeletonComponent,
  FluentSliderComponent,
  FluentSpinButtonComponent,
  FluentSpinnerComponent,
  FluentSwitchComponent,
  FluentTablistComponent,
  FluentTagComponent,
  FluentTagPickerComponent,
  FluentTextComponent,
  FluentTextareaComponent,
  FluentTheme,
  FluentToastComponent,
  FluentToolbarComponent,
  FluentTooltipComponent,
  FluentTreeComponent,
  FluentTreeNode,
} from 'fluent-ng';

interface ShowcaseSection {
  id: string;
  name: string;
  category: '基础' | '表单' | '导航' | '反馈' | '布局与集合';
  description: string;
  reactComponent: string;
  guidelines: string[];
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    FormsModule,
    FluentProviderDirective,
    FluentAccordionComponent,
    FluentAccordionItemComponent,
    FluentAvatarComponent,
    FluentAvatarGroupComponent,
    FluentBadgeComponent,
    FluentBreadcrumbComponent,
    FluentButtonComponent,
    FluentCardComponent,
    FluentCarouselComponent,
    FluentCheckboxComponent,
    FluentComboboxComponent,
    FluentDialogComponent,
    FluentDividerComponent,
    FluentDrawerComponent,
    FluentDropdownComponent,
    FluentFieldComponent,
    FluentIconComponent,
    FluentImageComponent,
    FluentInfoLabelComponent,
    FluentInputComponent,
    FluentLabelComponent,
    FluentLinkComponent,
    FluentListComponent,
    FluentListItemComponent,
    FluentMenuComponent,
    FluentMessageBarComponent,
    FluentNavComponent,
    FluentPersonaComponent,
    FluentPopoverComponent,
    FluentProgressBarComponent,
    FluentRadioGroupComponent,
    FluentRatingComponent,
    FluentSearchboxComponent,
    FluentSelectComponent,
    FluentSkeletonComponent,
    FluentSliderComponent,
    FluentSpinButtonComponent,
    FluentSpinnerComponent,
    FluentSwitchComponent,
    FluentTablistComponent,
    FluentTagComponent,
    FluentTagPickerComponent,
    FluentTextComponent,
    FluentTextareaComponent,
    FluentToastComponent,
    FluentToolbarComponent,
    FluentTooltipComponent,
    FluentTreeComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div fluentProvider [theme]="theme()" [dir]="'ltr'" class="showcase-shell">
      <header class="showcase-header">
        <div class="showcase-brand">
          <span class="showcase-logo"><fluent-icon name="check" [size]="18" /></span>
          <div>
            <fluent-text size="subtitle" weight="semibold">Fluent NG</fluent-text>
            <fluent-text size="caption" tone="secondary">Angular 22 · Fluent 2 Design System</fluent-text>
          </div>
        </div>
        <div class="showcase-header-actions">
          <fluent-searchbox [(ngModel)]="search" placeholder="搜索组件..." />
          <fluent-button appearance="subtle" [icon]="theme() === 'light' ? 'settings' : 'home'" ariaLabel="切换深色主题" (clicked)="toggleTheme()" />
          <fluent-button appearance="subtle" label="高对比度" [pressed]="highContrast()" (clicked)="highContrast.set(!highContrast())" />
        </div>
      </header>

      <div class="showcase-body">
        <aside class="showcase-nav">
          @for (category of categories; track category) {
            <div class="showcase-nav-group">
              <div class="showcase-nav-title">{{ category }}</div>
              @for (section of sectionsByCategory(category); track section.id) {
                <button
                  type="button"
                  class="showcase-nav-item"
                  [class.showcase-nav-item-active]="active() === section.id"
                  (click)="active.set(section.id)"
                >
                  {{ section.name }}
                </button>
              }
            </div>
          }
        </aside>

        <main class="showcase-main">
          @if (active() === 'overview') {
            <section class="showcase-hero">
              <fluent-badge color="brand">Angular 22.2.2</fluent-badge>
              <fluent-text size="display" weight="semibold">Fluent 2 for Angular</fluent-text>
              <fluent-text size="subtitle" tone="secondary">
                依据 Microsoft Fluent 2 React 组件清单与设计准则构建的 48 个原生 Angular 独立组件，完整还原 Fluent 2 设计令牌、明暗主题与 WAI-ARIA 无障碍交互。
              </fluent-text>
              <div class="showcase-hero-stats">
                <fluent-card appearance="filled"><fluent-text size="title">48</fluent-text><fluent-text size="caption" tone="secondary">组件</fluent-text></fluent-card>
                <fluent-card appearance="filled"><fluent-text size="title">3</fluent-text><fluent-text size="caption" tone="secondary">主题模式</fluent-text></fluent-card>
                <fluent-card appearance="filled"><fluent-text size="title">CVA</fluent-text><fluent-text size="caption" tone="secondary">表单双向绑定</fluent-text></fluent-card>
              </div>
              <fluent-message-bar intent="info" title="设计来源">
                组件分类与名称对应 fluent2.microsoft.design 的 Web React 清单，视觉与交互遵循 Fluent 2 Design Language（Segoe UI、4px 圆角、品牌蓝 \#0f6cbd、焦点环与 4.5:1 对比度）。
              </fluent-message-bar>
              <fluent-button appearance="primary" size="large" label="浏览 Button 组件" (clicked)="active.set('button')" />
            </section>
          } @else if (currentSection(); as section) {
            <div class="showcase-section-head">
                  <fluent-breadcrumb [items]="breadcrumbItems" />
              <fluent-text size="subheadline" weight="semibold">{{ section.name }}</fluent-text>
              <fluent-text tone="secondary">{{ section.description }}</fluent-text>
              <fluent-badge appearance="outline" size="small">React 对应：{{ section.reactComponent }}</fluent-badge>
            </div>

            <fluent-card class="showcase-demo">
              @switch (section.id) {
                @case ('button') {
                  <div class="demo-row">
                    <fluent-button appearance="primary" label="Primary" />
                    <fluent-button appearance="secondary" label="Secondary" />
                    <fluent-button appearance="outline" label="Outline" />
                    <fluent-button appearance="subtle" label="Subtle" />
                    <fluent-button appearance="transparent" label="Transparent" />
                    <fluent-button appearance="primary" icon="add" label="New mail" />
                    <fluent-button appearance="secondary" icon="delete" label="Delete" [danger]="true" />
                    <fluent-button appearance="subtle" icon="settings" ariaLabel="Settings" />
                    <fluent-button appearance="secondary" label="Disabled" [disabled]="true" />
                  </div>
                  <fluent-divider label="尺寸与切换" />
                  <div class="demo-row">
                    <fluent-button appearance="primary" size="small" label="Small" />
                    <fluent-button appearance="primary" label="Medium" />
                    <fluent-button appearance="primary" size="large" label="Large" />
                    <fluent-button appearance="subtle" label="Bold" [pressed]="togglePressed" (clicked)="togglePressed = !togglePressed" />
                  </div>
                  <fluent-message-bar intent="info" title="Fluent 2 布局准则">
                    一个布局中只使用一个 primary 按钮突出最重要的操作；按钮文案使用主动语态、句首大写且不加句号。
                  </fluent-message-bar>
                }
                @case ('icon') {
                  <div class="demo-row demo-icons">
                    @for (name of iconNames; track name) {
                      <div class="demo-icon-cell"><fluent-icon [name]="name" [size]="24" /><span>{{ name }}</span></div>
                    }
                  </div>
                }
                @case ('text') {
                  <fluent-text size="display">Display</fluent-text>
                  <fluent-text size="subheadline">Subheadline</fluent-text>
                  <fluent-text size="title">Title</fluent-text>
                  <fluent-text size="subtitle">Subtitle</fluent-text>
                  <fluent-text size="body">Body · Segoe UI 14/20</fluent-text>
                  <fluent-text size="caption" tone="secondary">Caption · Secondary tone</fluent-text>
                  <fluent-text size="body" tone="brand" weight="semibold">Brand emphasis</fluent-text>
                  <fluent-text size="body" tone="success">Success</fluent-text>
                  <fluent-text size="body" tone="warning">Warning</fluent-text>
                  <fluent-text size="body" tone="error">Error</fluent-text>
                }
                @case ('label') {
                  <fluent-label [required]="true">项目名称</fluent-label>
                  <fluent-input placeholder="输入项目名称" />
                  <fluent-divider />
                  <fluent-label size="small">小尺寸标签</fluent-label>
                }
                @case ('link') {
                  <div class="demo-row">
                    <a fluentLink href="https://fluent2.microsoft.design" target="_blank">Fluent 2 Design System</a>
                    <fluent-link href="https://fluent2.microsoft.design" target="_blank">自定义 Link 元素</fluent-link>
                    <a fluentLink appearance="subtle" href="#">Subtle link</a>
                    <a fluentLink [disabled]="true" href="#">Disabled link</a>
                  </div>
                }
                @case ('divider') {
                  <fluent-text>第一部分内容</fluent-text>
                  <fluent-divider label="或" />
                  <fluent-text>第二部分内容</fluent-text>
                  <div class="demo-row"><span>左</span><fluent-divider [vertical]="true" /><span>右</span></div>
                }
                @case ('card') {
                  <div class="demo-grid-3">
                    <fluent-card><fluent-text weight="semibold">Elevated</fluent-text><fluent-text size="caption" tone="secondary">默认抬升卡片，使用 shadow2</fluent-text></fluent-card>
                    <fluent-card appearance="filled"><fluent-text weight="semibold">Filled</fluent-text><fluent-text size="caption" tone="secondary">无阴影中性填充</fluent-text></fluent-card>
                    <fluent-card appearance="outline" [selectable]="true" [selected]="cardSelected" (selectedChange)="cardSelected = $event">
                      <fluent-text weight="semibold">Selectable</fluent-text>
                      <fluent-text size="caption" tone="secondary">点击或按 Enter / Space 切换选中态：{{ cardSelected ? '已选中' : '未选中' }}</fluent-text>
                    </fluent-card>
                  </div>
                }
                @case ('badge') {
                  <div class="demo-row">
                    <fluent-badge>Neutral</fluent-badge>
                    <fluent-badge color="brand">Brand</fluent-badge>
                    <fluent-badge color="success" [icon]="true">Active</fluent-badge>
                    <fluent-badge color="warning" [icon]="true">Pending</fluent-badge>
                    <fluent-badge color="danger">Failed</fluent-badge>
                    <fluent-badge appearance="outline">Outline</fluent-badge>
                    <fluent-badge size="small">Small</fluent-badge>
                  </div>
                }
                @case ('avatar') {
                  <div class="demo-row">
                    <fluent-avatar name="Ada Lovelace" />
                    <fluent-avatar name="Grace Hopper" status="available" />
                    <fluent-avatar name="Alan Turing" status="busy" size="large" />
                    <fluent-avatar name="Katherine Johnson" shape="square" status="away" />
                    <fluent-avatar name="Offline User" status="offline" [inactive]="true" />
                  </div>
                }
                @case ('avatar-group') {
                  <fluent-avatar-group [people]="people" [max]="4" size="large" />
                }
                @case ('checkbox') {
                  <div class="demo-stack">
                    <fluent-checkbox label="接收邮件通知" [(ngModel)]="checkA" />
                    <fluent-checkbox label="接收短信通知" [(ngModel)]="checkB" />
                    <fluent-checkbox label="部分选择（Indeterminate）" [indeterminate]="true" />
                    <fluent-checkbox label="禁用选项" [disabled]="true" [checked]="true" />
                    <fluent-text size="caption" tone="secondary">邮件：{{ checkA }} · 短信：{{ checkB }}</fluent-text>
                  </div>
                }
                @case ('switch') {
                  <div class="demo-stack">
                    <fluent-switch label="自动保存更改" [(ngModel)]="switchOn" />
                    <fluent-switch label="深色模式同步" [checked]="true" />
                    <fluent-switch label="不可用" [disabled]="true" />
                    <fluent-text size="caption" tone="secondary">即时生效使用 Switch，需提交的表单选择使用 Checkbox。</fluent-text>
                  </div>
                }
                @case ('radio-group') {
                  <fluent-radio-group label="部署环境" [options]="radioOptions" [(ngModel)]="radioValue" />
                  <fluent-text size="caption" tone="secondary">当前选择：{{ radioValue }}</fluent-text>
                }
                @case ('input') {
                  <fluent-field label="搜索关键字" for="search-keyword" hint="支持中英文与数字" [required]="true">
                    <fluent-input inputId="search-keyword" [(ngModel)]="inputValue" placeholder="请输入内容" [required]="true" prefixIcon="search" suffixIcon="close" />
                  </fluent-field>
                  <div class="demo-row demo-row-align-start">
                    <fluent-field label="Outline">
                      <fluent-input placeholder="Outline" />
                    </fluent-field>
                    <fluent-field label="Underline">
                      <fluent-input appearance="underline" placeholder="Underline" />
                    </fluent-field>
                    <fluent-field label="Filled darker">
                      <fluent-input appearance="filled-darker" placeholder="Filled darker" />
                    </fluent-field>
                    <fluent-field label="Filled lighter">
                      <fluent-input appearance="filled-lighter" placeholder="Filled lighter" />
                    </fluent-field>
                  </div>
                  <div class="demo-row demo-row-align-start">
                    <fluent-field label="Small">
                      <fluent-input size="small" placeholder="Small" />
                    </fluent-field>
                    <fluent-field label="Medium">
                      <fluent-input placeholder="Medium" />
                    </fluent-field>
                    <fluent-field label="Large">
                      <fluent-input size="large" placeholder="Large" />
                    </fluent-field>
                  </div>
                  <fluent-field label="错误状态" validationState="error" validationMessage="该字段为必填项">
                    <fluent-input [invalid]="true" value="" />
                  </fluent-field>
                  <div class="demo-row demo-row-align-start">
                    <fluent-field label="Disabled">
                      <fluent-input [disabled]="true" value="不可编辑" />
                    </fluent-field>
                    <fluent-field label="Readonly">
                      <fluent-input [readonly]="true" value="只读内容" />
                    </fluent-field>
                  </div>
                  <fluent-text size="caption" tone="secondary">当前值：{{ inputValue || '（空）' }}</fluent-text>
                }
                @case ('textarea') {
                  <fluent-field label="反馈内容" for="feedback" hint="最多 500 字">
                    <fluent-textarea inputId="feedback" [(ngModel)]="textareaValue" [rows]="4" placeholder="请描述您的建议..." />
                  </fluent-field>
                  <div class="demo-row demo-row-align-start">
                    <fluent-field label="Underline">
                      <fluent-textarea appearance="underline" [rows]="2" placeholder="Underline" />
                    </fluent-field>
                    <fluent-field label="Small" validationState="error" validationMessage="内容不能为空">
                      <fluent-textarea size="small" [invalid]="true" [rows]="2" placeholder="Small" />
                    </fluent-field>
                  </div>
                }
                @case ('field') {
                  <fluent-field label="项目名称" hint="将显示在导航窗格中" [required]="true">
                    <fluent-input placeholder="例如：Fluent 后台" />
                  </fluent-field>
                  <fluent-field label="邮箱" validationState="error" validationMessage="请输入有效的邮箱地址">
                    <fluent-input type="email" [invalid]="true" value="invalid" />
                  </fluent-field>
                }
                @case ('select') {
                  <fluent-field label="区域" for="region">
                    <fluent-select inputId="region" [options]="selectOptions" [(ngModel)]="selectValue" placeholder="请选择" />
                  </fluent-field>
                  <div class="demo-row demo-row-align-start">
                    <fluent-field label="Underline">
                      <fluent-select appearance="underline" size="small" [options]="selectOptions" placeholder="小尺寸" />
                    </fluent-field>
                    <fluent-field label="错误状态" validationState="error" validationMessage="请选择区域">
                      <fluent-select [invalid]="true" [options]="selectOptions" placeholder="必填" />
                    </fluent-field>
                  </div>
                  <fluent-text size="caption" tone="secondary">已选：{{ selectValue }}</fluent-text>
                }
                @case ('combobox') {
                  <fluent-field label="选择城市" hint="支持输入过滤与键盘导航">
                    <fluent-combobox [options]="comboOptions" [(ngModel)]="comboValue" placeholder="输入或选择城市" />
                  </fluent-field>
                  <fluent-combobox appearance="underline" size="small" [options]="comboOptions" placeholder="小尺寸下划线" />
                  <fluent-text size="caption" tone="secondary">已选：{{ comboValue || '（空）' }}</fluent-text>
                }
                @case ('searchbox') {
                  <fluent-searchbox [(ngModel)]="search" placeholder="搜索文档..." />
                  <div class="demo-row demo-row-align-start">
                    <fluent-searchbox appearance="underline" size="small" placeholder="下划线 · Small" />
                    <fluent-searchbox appearance="filled-darker" size="large" placeholder="填充 · Large" />
                  </div>
                  <fluent-text size="caption" tone="secondary">搜索词：{{ search || '（空）' }}</fluent-text>
                }
                @case ('spin-button') {
                  <fluent-field label="数量" for="quantity">
                    <fluent-spin-button inputId="quantity" [(ngModel)]="spinValue" [min]="0" [max]="10" />
                  </fluent-field>
                  <div class="demo-row">
                    <fluent-spin-button appearance="underline" size="small" [value]="2" />
                    <fluent-spin-button appearance="filled-darker" size="large" [value]="8" />
                  </div>
                  <fluent-text size="caption" tone="secondary">数值：{{ spinValue }}</fluent-text>
                }
                @case ('slider') {
                  <fluent-slider label="音量" [(ngModel)]="sliderValue" [min]="0" [max]="100" />
                  <fluent-slider label="纵向滑块" orientation="vertical" [value]="40" />
                  <fluent-text size="caption" tone="secondary">{{ sliderValue }}%</fluent-text>
                }
                @case ('progress-bar') {
                  <fluent-progress-bar [value]="sliderValue" label="上传进度" [showValue]="true" />
                  <fluent-progress-bar [value]="75" label="成功" color="success" size="large" />
                  <fluent-progress-bar [value]="40" label="警告" color="warning" />
                  <fluent-progress-bar [value]="20" label="错误" color="error" />
                }
                @case ('spinner') {
                  <div class="demo-row">
                    <fluent-spinner size="xsmall" />
                    <fluent-spinner size="small" />
                    <fluent-spinner label="正在加载..." />
                    <fluent-spinner size="large" label="Large" />
                  </div>
                }
                @case ('skeleton') {
                  <div class="demo-stack">
                    <fluent-skeleton [height]="'20px'" [width]="'60%'" />
                    <fluent-skeleton [height]="'14px'" [width]="'90%'" />
                    <fluent-skeleton [height]="'14px'" [width]="'75%'" />
                    <fluent-skeleton shape="circle" [width]="'56px'" [height]="'56px'" />
                  </div>
                }
                @case ('accordion') {
                  <fluent-accordion>
                    @for (item of accordionItems; track item.title) {
                      <fluent-accordion-item [title]="item.title" [expanded]="item.expanded" (expandedChange)="item.expanded = $event">
                        {{ item.content }}
                      </fluent-accordion-item>
                    }
                  </fluent-accordion>
                }
                @case ('tablist') {
                  <fluent-tablist [tabs]="tabItems" [selected]="selectedTab" (selectedChange)="selectedTab = $event">
                    @switch (selectedTab) {
                      @case ('overview') { <fluent-text>概览面板：展示当前资源的摘要信息。</fluent-text> }
                      @case ('activity') { <fluent-text>活动面板：显示最近的操作记录。</fluent-text> }
                      @case ('settings') { <fluent-text>设置面板：配置权限与通知。</fluent-text> }
                    }
                  </fluent-tablist>
                }
                @case ('breadcrumb') {
                  <fluent-breadcrumb [items]="breadcrumbDemo" />
                }
                @case ('nav') {
                  <div class="demo-row demo-row-align-start">
                    <fluent-nav [items]="navItems" [selected]="navSelected" header="工作区" (selectedChange)="navSelected = $event" />
                    <fluent-nav [items]="navItems" [selected]="navSelected" orientation="horizontal" (selectedChange)="navSelected = $event" />
                  </div>
                }
                @case ('list') {
                  <fluent-list>
                    <fluent-list-item>收件箱 · 12 条未读</fluent-list-item>
                    <fluent-list-item>已发送</fluent-list-item>
                    <fluent-list-item>草稿箱</fluent-list-item>
                  </fluent-list>
                }
                @case ('menu') {
                  <fluent-menu label="新建" triggerIcon="add" [items]="menuItems" (selected)="lastAction = '新建：' + $event" />
                  <fluent-menu label="更多操作" triggerIcon="more" appearance="subtle" [items]="menuItems" (selected)="lastAction = '操作：' + $event" />
                  <fluent-text size="caption" tone="secondary">{{ lastAction }}</fluent-text>
                }
                @case ('dropdown') {
                  <fluent-dropdown label="选择操作" triggerIcon="filter" [items]="menuItems" (selected)="lastAction = '下拉操作：' + $event" />
                  <fluent-text size="caption" tone="secondary">{{ lastAction }}</fluent-text>
                }
                @case ('tooltip') {
                  <div class="demo-row">
                    <fluent-tooltip content="顶部提示" position="top"><fluent-button label="Top" /></fluent-tooltip>
                    <fluent-tooltip content="底部提示" position="bottom"><fluent-button label="Bottom" /></fluent-tooltip>
                    <fluent-tooltip content="右侧提示" position="right"><fluent-button icon="info" ariaLabel="Info" /></fluent-tooltip>
                  </div>
                }
                @case ('popover') {
                  <fluent-popover header="上下文信息">
                    Fluent 2 的 Popover 用于呈现非阻塞性的辅助内容，不会打断用户的当前任务。
                  </fluent-popover>
                }
                @case ('dialog') {
                  <fluent-button appearance="primary" label="打开模态对话框" (clicked)="dialogOpen = true" />
                  <fluent-dialog [open]="dialogOpen" title="删除此文件？" (openChange)="dialogOpen = $event" (confirmed)="lastAction = '已确认删除'">
                    此操作无法撤销，文件将被永久移除。
                    <div fluentDialogActions>
                      <fluent-button appearance="secondary" label="Cancel" (clicked)="dialogOpen = false" />
                      <fluent-button appearance="primary" label="Delete" [danger]="true" (clicked)="dialogOpen = false; lastAction = '已确认删除'" />
                    </div>
                  </fluent-dialog>
                  <fluent-text size="caption" tone="secondary">{{ lastAction }}</fluent-text>
                }
                @case ('drawer') {
                  <fluent-button appearance="secondary" label="打开侧边抽屉" (clicked)="drawerOpen = true" />
                  <fluent-drawer [open]="drawerOpen" title="筛选条件" (openChange)="drawerOpen = $event">
                    <fluent-field label="关键字"><fluent-input placeholder="输入筛选条件" /></fluent-field>
                    <fluent-field label="状态"><fluent-select [options]="selectOptions" /></fluent-field>
                  </fluent-drawer>
                }
                @case ('message-bar') {
                  <div class="demo-stack">
                    <fluent-message-bar intent="info" title="信息">系统将于今晚 22:00 进行维护。</fluent-message-bar>
                    <fluent-message-bar intent="success" title="已完成">更改已成功保存。</fluent-message-bar>
                    <fluent-message-bar intent="warning" title="注意">磁盘空间即将用尽。</fluent-message-bar>
                    <fluent-message-bar intent="error" title="出错" [dismissible]="true" (dismissed)="lastAction = '错误提示已关闭'">无法连接服务器，请稍后重试。</fluent-message-bar>
                  </div>
                }
                @case ('toast') {
                  <div class="demo-row">
                    <fluent-toast message="已保存到云端" intent="success" (dismissed)="lastAction = '已关闭 Toast'" />
                  </div>
                  <fluent-button appearance="secondary" label="触发保存 Toast" (clicked)="toastVisible = !toastVisible" />
                  @if (toastVisible) {
                    <fluent-toast message="操作已完成" title="成功" intent="info" [actionLabel]="'撤销'" (action)="toastVisible = false; lastAction = '已撤销'" (dismissed)="toastVisible = false" />
                  }
                  <fluent-text size="caption" tone="secondary">{{ lastAction }}</fluent-text>
                }
                @case ('tag') {
                  <div class="demo-row">
                    <fluent-tag label="设计" [dismissible]="true" (dismissed)="lastAction = '移除设计标签'">设计</fluent-tag>
                    <fluent-tag label="前端" appearance="brand">前端</fluent-tag>
                    <fluent-tag label="Angular" [selected]="true">Angular</fluent-tag>
                    <fluent-tag label="Outline" appearance="outline">Outline</fluent-tag>
                  </div>
                  <fluent-text size="caption" tone="secondary">{{ lastAction }}</fluent-text>
                }
                @case ('tag-picker') {
                  <fluent-tag-picker [options]="comboOptions" [selected]="selectedTags" (selectedChange)="selectedTags = $event" />
                  <fluent-text size="caption" tone="secondary">已选标签：{{ selectedTags.join(', ') || '（空）' }}</fluent-text>
                }
                @case ('toolbar') {
                  <fluent-toolbar ariaLabel="文档操作">
                    <fluent-button appearance="subtle" icon="edit" ariaLabel="编辑" />
                    <fluent-button appearance="subtle" icon="delete" ariaLabel="删除" />
                    <fluent-divider [vertical]="true" />
                    <fluent-button appearance="subtle" icon="add" label="新建" />
                    <fluent-button appearance="primary" label="保存" />
                  </fluent-toolbar>
                }
                @case ('persona') {
                  <div class="demo-row demo-row-align-start">
                    <fluent-persona name="Ada Lovelace" secondaryText="架构师" tertiaryText="在线" status="available" />
                    <fluent-persona name="Grace Hopper" secondaryText="工程经理" tertiaryText="忙碌" status="busy" size="large" />
                  </div>
                }
                @case ('rating') {
                  <fluent-rating [(ngModel)]="rating" [size]="24" />
                  <fluent-text size="caption" tone="secondary">评分：{{ rating }} / 5</fluent-text>
                }
                @case ('tree') {
                  <fluent-tree [nodes]="treeNodes" [selected]="treeSelected" [defaultExpanded]="['docs']" (selectedChange)="treeSelected = $event" />
                  <fluent-text size="caption" tone="secondary">选中节点：{{ treeSelected }}</fluent-text>
                }
                @case ('carousel') {
                  <fluent-carousel ariaLabel="Fluent 2 示例轮播" [slides]="carouselSlides" [activeIndex]="carouselIndex" (indexChange)="carouselIndex = $event" />
                }
                @case ('info-label') {
                  <fluent-info-label label="什么是设计令牌？">
                    设计令牌是设计决策的可移植名称，用来统一颜色、字体、间距、圆角与阴影等视觉属性。
                  </fluent-info-label>
                }
                @case ('image') {
                  <fluent-image
                    src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='180'%3E%3Crect width='320' height='180' fill='%230f6cbd'/%3E%3Ctext x='160' y='100' font-family='Segoe UI' font-size='24' fill='white' text-anchor='middle'%3EFluent 2%3C/text%3E%3C/svg%3E"
                    alt="Fluent 2 示例图"
                    shape="16x9"
                  />
                }
              }
            </fluent-card>

            <div class="showcase-guidelines">
              <fluent-text size="body" weight="semibold">Fluent 2 设计要点</fluent-text>
              <ul>
                @for (point of section.guidelines; track point) {
                  <li>{{ point }}</li>
                }
              </ul>
            </div>
          }
        </main>
      </div>
    </div>
  `,
  styles: [`
    .showcase-shell { min-height: 100vh; display: flex; flex-direction: column; }
    .showcase-header {
      display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px;
      padding: 12px 24px; background: var(--colorNeutralBackground1);
      border-bottom: var(--strokeWidthThin) solid var(--colorNeutralStroke1);
      box-shadow: var(--shadow2); position: sticky; top: 0; z-index: 50;
    }
    .showcase-brand { display: flex; align-items: center; gap: 12px; }
    .showcase-logo {
      display: inline-flex; align-items: center; justify-content: center;
      width: 36px; height: 36px; border-radius: var(--borderRadiusLarge);
      background: var(--colorBrandBackground); color: var(--colorNeutralForegroundOnBrand);
    }
    .showcase-header-actions { display: flex; align-items: center; gap: 8px; }
    .showcase-body { display: flex; flex: 1; min-height: 0; }
    .showcase-nav {
      width: 220px; flex: none; padding: 16px 12px;
      background: var(--colorNeutralBackground1);
      border-inline-end: var(--strokeWidthThin) solid var(--colorNeutralStroke1);
      overflow-y: auto; max-height: calc(100vh - 64px); position: sticky; top: 64px;
    }
    .showcase-nav-group { margin-bottom: 16px; }
    .showcase-nav-title { padding: 4px 12px; font-size: var(--fontSizeBase200); font-weight: var(--fontWeightSemibold); color: var(--colorNeutralForeground3); text-transform: uppercase; letter-spacing: 0.04em; }
    .showcase-nav-item {
      display: block; width: 100%; text-align: start; padding: 6px 12px; min-height: 32px;
      border: 0; border-radius: var(--borderRadiusMedium);
      background: transparent; color: var(--colorNeutralForeground2);
      font-family: inherit; font-size: var(--fontSizeBase300); cursor: pointer;
    }
    .showcase-nav-item:hover { background: var(--colorSubtleBackgroundHover); }
    .showcase-nav-item-active { background: var(--colorNeutralBackground1Selected); color: var(--colorNeutralForeground1); font-weight: var(--fontWeightSemibold); box-shadow: inset 2px 0 0 var(--colorCompoundBrandStroke); }
    .showcase-main { flex: 1; min-width: 0; padding: 24px 32px; display: flex; flex-direction: column; gap: 20px; }
    .showcase-hero { display: flex; flex-direction: column; align-items: flex-start; gap: 16px; max-width: 880px; }
    .showcase-hero-stats { display: grid; grid-template-columns: repeat(3, minmax(120px, 1fr)); gap: 12px; width: 100%; }
    .showcase-section-head { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; }
    .showcase-demo { display: flex; flex-direction: column; align-items: stretch; gap: 16px; min-height: 220px; }
    .showcase-guidelines { background: var(--colorNeutralBackground1); border: var(--strokeWidthThin) solid var(--colorNeutralStroke1); border-radius: var(--borderRadiusLarge); padding: 16px 20px; }
    .showcase-guidelines ul { margin: 8px 0 0; padding-inline-start: 20px; color: var(--colorNeutralForeground2); font-size: var(--fontSizeBase300); line-height: 1.8; }
    .demo-row { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }
    .demo-row-align-start { align-items: flex-start; }
    .demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 10px; }
    .demo-grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; }
    .demo-icons { display: grid; grid-template-columns: repeat(auto-fill, minmax(96px, 1fr)); gap: 12px; }
    .demo-icon-cell { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 12px; border-radius: var(--borderRadiusMedium); background: var(--colorNeutralBackground2); font-size: var(--fontSizeBase200); color: var(--colorNeutralForeground3); }
    @media (max-width: 860px) {
      .showcase-nav { display: none; }
      .showcase-main { padding: 16px; }
    }
  `],
})
export class AppComponent {
  private readonly lightTheme = signal<FluentTheme>('light');
  readonly highContrast = signal(false);
  readonly theme = computed<FluentTheme>(() => (this.highContrast() ? 'high-contrast' : this.lightTheme()));
  readonly search = signal('');
  readonly active = signal('overview');

  checkA = true;
  checkB = false;
  switchOn = true;
  togglePressed = false;
  cardSelected = false;
  radioValue = 'production';
  inputValue = 'Fluent NG';
  textareaValue = '';
  selectValue = 'east';
  comboValue = '';
  spinValue = 3;
  sliderValue = 64;
  selectedTab = 'overview';
  navSelected = 'home';
  lastAction = '';
  dialogOpen = false;
  drawerOpen = false;
  toastVisible = false;
  selectedTags = ['Angular', 'Fluent 2'];
  rating = 4;
  treeSelected = 'button';
  carouselIndex = 0;

  readonly categories = ['基础', '表单', '导航', '反馈', '布局与集合'] as const;

  readonly sections: ShowcaseSection[] = [
    { id: 'button', name: 'Button', category: '基础', description: '按钮触发单一操作或事件，是界面中最重要的行动入口。', reactComponent: 'Button', guidelines: ['每个布局中仅使用一个 primary 按钮', '文案简洁，使用主动语态与句首大写', '保证文本 4.5:1、图标 3:1 的对比度'] },
    { id: 'icon', name: 'Icon', category: '基础', description: '图标以语义化方式表示概念、对象或操作。', reactComponent: 'Icon', guidelines: ['内置常用 Fluent 风格 SVG 图标', '通过 FluentIconRegistry.register() 扩展自定义图标', '装饰性图标默认 aria-hidden="true"'] },
    { id: 'text', name: 'Text', category: '基础', description: '排版组件统一字体、字号、字重与语义颜色。', reactComponent: 'Text', guidelines: ['使用 Segoe UI 与 Fluent 2 字号阶梯', '语义色用于成功、警告与错误反馈', '支持截断、单行与对齐'] },
    { id: 'label', name: 'Label', category: '基础', description: '为表单控件提供可访问的名称。', reactComponent: 'Label', guidelines: ['通过 for 关联控件 id', '必填字段显示红色星号', '使用句首大写'] },
    { id: 'link', name: 'Link', category: '基础', description: '交互式文本，用于页面内或跨应用导航。', reactComponent: 'Link', guidelines: ['导航到另一个位置应使用 Link 而非 Button', 'target="_blank" 自动添加 noopener noreferrer', '支持 disabled 与 subtle/inverted 外观'] },
    { id: 'divider', name: 'Divider', category: '基础', description: '通过视觉分隔建立内容节奏与层级。', reactComponent: 'Divider', guidelines: ['支持水平与垂直方向', '可通过 label 显示分隔文案', '使用中性描边令牌'] },
    { id: 'card', name: 'Card', category: '基础', description: '将相关内容组织成具有层级与边界的独立表面。', reactComponent: 'Card', guidelines: ['使用 elevated、filled 或 outline 外观表达内容层级', '可选卡片必须支持 Enter / Space 并暴露 aria-pressed', '避免在可选卡片内部再嵌套按钮或链接'] },
    { id: 'badge', name: 'Badge', category: '基础', description: '传达关联组件的状态或描述。', reactComponent: 'Badge', guidelines: ['状态色与 Fluent 2 调色板一致', '支持小尺寸、药丸圆角与状态点', '不要仅依赖颜色传达状态'] },
    { id: 'avatar', name: 'Avatar', category: '基础', description: '以图像或首字母表示人员或组织，并可显示状态。', reactComponent: 'Avatar', guidelines: ['无图片时自动显示姓名首字母', '支持 available/busy/away/offline 状态', '提供五种标准尺寸'] },
    { id: 'avatar-group', name: 'Avatar group', category: '基础', description: '以重叠方式展示多个头像。', reactComponent: 'Avatar group', guidelines: ['通过 max 限制显示数量', '超出数量显示 +N 溢出头像', '保持圆形裁切与描边'] },
    { id: 'checkbox', name: 'Checkbox', category: '表单', description: '允许从一组选项中多选，或切换单项状态。', reactComponent: 'Checkbox', guidelines: ['支持 indeterminate 半选状态', '不立即生效，需要提交步骤；即时生效请用 Switch', '支持 Angular ControlValueAccessor'] },
    { id: 'switch', name: 'Switch', category: '表单', description: '在两个互斥状态间切换并立即生效。', reactComponent: 'Switch', guidelines: ['用于立即生效的设置项', '标签保持简洁，明确表达开关含义', '支持键盘 Space 切换'] },
    { id: 'radio-group', name: 'Radio group', category: '表单', description: '从短列表中选择唯一一项。', reactComponent: 'Radio group', guidelines: ['选项超过 4 个时考虑 Select', '支持纵向与横向排列', '使用 radiogroup 语义'] },
    { id: 'input', name: 'Input', category: '表单', description: '输入短文本数据。', reactComponent: 'Input', guidelines: ['默认 outline 外观：4px 全圆角与中性底边，聚焦时显示品牌蓝下划线', '宽度应匹配预期输入内容的长度，并始终提供可见标签（Field 的 for 配合 Input 的 inputId）', 'Placeholder 仅作格式提示，不承载必要信息；错误态使用红色底线与字段说明', '支持 outline、underline、filled-darker、filled-lighter 四种外观与 ngModel / reactive forms'] },
    { id: 'textarea', name: 'Textarea', category: '表单', description: '输入较长的多行文本。', reactComponent: 'Textarea', guidelines: ['默认可垂直调整大小', '配合 Field 显示标签与字符提示'] },
    { id: 'field', name: 'Field', category: '表单', description: '将标签、控件、提示与校验信息组合在一起。', reactComponent: 'Field', guidelines: ['标签与控件保持可访问关联', '校验信息包含 error/warning/success/info 状态', '支持纵向与横向布局'] },
    { id: 'select', name: 'Select', category: '表单', description: '从至少四个选项中选择一项。', reactComponent: 'Select', guidelines: ['少于四个选项考虑 Radio group', '使用原生 select 保证移动端体验', '支持 placeholder 与禁用选项'] },
    { id: 'combobox', name: 'Combobox', category: '表单', description: '结合输入框与可过滤选项列表。', reactComponent: 'Combobox', guidelines: ['支持输入过滤与键盘上下键导航', '使用 aria-expanded / aria-activedescendant', '点击外部自动关闭'] },
    { id: 'searchbox', name: 'Searchbox', category: '表单', description: '专门用于搜索的输入框。', reactComponent: 'Searchbox', guidelines: ['内置搜索与清除图标', '支持 outline、underline 与填充外观', '回车触发 searched 事件，禁用时隐藏清除按钮'] },
    { id: 'spin-button', name: 'Spin button', category: '表单', description: '通过增减按钮快速调整数值。', reactComponent: 'Spin button', guidelines: ['限制在 min/max 范围内', '到达边界时禁用相应按钮', '可直接键入数值'] },
    { id: 'slider', name: 'Slider', category: '表单', description: '在连续或离散区间内设置数值。', reactComponent: 'Slider', guidelines: ['使用品牌色填充进度轨道', '提供 aria-valuemin / aria-valuemax', '支持禁用态'] },
    { id: 'progress-bar', name: 'Progress bar', category: '反馈', description: '传达任务或系统进度。', reactComponent: 'Progress bar', guidelines: ['确定性进度使用 0–100 数值', '语义色区分成功、警告与错误', '提供 aria-valuenow 属性'] },
    { id: 'spinner', name: 'Spinner', category: '反馈', description: '表示正在处理且耗时未知。', reactComponent: 'Spinner', guidelines: ['尊重 prefers-reduced-motion', '可搭配文字标签说明状态', '提供四种尺寸'] },
    { id: 'skeleton', name: 'Skeleton', category: '反馈', description: '在内容加载时显示占位轮廓，不阻塞页面交互。', reactComponent: 'Skeleton', guidelines: ['形状与真实内容保持一致', '使用中性浅灰渐变动画', '避免过快的闪烁频率'] },
    { id: 'accordion', name: 'Accordion', category: '布局与集合', description: '将相关内容分组并可展开/折叠。', reactComponent: 'Accordion', guidelines: ['标题清楚描述分组内容', '使用 chevron 图标指示展开状态', '支持键盘与 aria-expanded'] },
    { id: 'tablist', name: 'Tablist', category: '导航', description: '在同一上下文中切换相关分类内容。', reactComponent: 'Tablist', guidelines: ['支持方向键切换焦点', '选中标签使用品牌色下划线', '不用于跨页面导航'] },
    { id: 'breadcrumb', name: 'Breadcrumb', category: '导航', description: '帮助用户理解并回溯站点层级。', reactComponent: 'Breadcrumb', guidelines: ['最后一项为当前页面且不可点击', '使用 chevronRight 作为分隔符', '提供 nav 与 aria-current="page"'] },
    { id: 'nav', name: 'Nav', category: '导航', description: '提供主要区域或页面的导航链接列表。', reactComponent: 'Nav', guidelines: ['支持纵向与横向方向', '选中项使用品牌色指示条', '可设置分组标题'] },
    { id: 'list', name: 'List', category: '布局与集合', description: '以纵向堆叠呈现同类条目。', reactComponent: 'List', guidelines: ['使用 list / listitem 语义', '提供小、中、大三种密度', '悬停显示轻微背景反馈'] },
    { id: 'menu', name: 'Menu', category: '导航', description: '由触发器展开的隐藏操作列表。', reactComponent: 'Menu', guidelines: ['菜单项文案简短且结构一致', '支持图标与禁用项', '使用 menu / menuitem 语义'] },
    { id: 'dropdown', name: 'Dropdown', category: '导航', description: '由触发器打开的操作或选项列表，与 React Dropdown 对应。', reactComponent: 'Dropdown', guidelines: ['触发器文案明确表达操作集合', '菜单项文案简短且结构一致', '使用 menu / menuitem 语义'] },
    { id: 'tooltip', name: 'Tooltip', category: '反馈', description: '在目标附近提供补充性上下文信息。', reactComponent: 'Tooltip', guidelines: ['仅放置简短说明，不承载关键操作', '支持四个方向与悬停/聚焦触发', '不阻挡点击（pointer-events: none）'] },
    { id: 'popover', name: 'Popover', category: '反馈', description: '非阻塞性的轻量上下文表面。', reactComponent: 'Popover', guidelines: ['不打断当前工作流', '包含标题与关闭按钮', '适合展示补充说明'] },
    { id: 'dialog', name: 'Dialog', category: '反馈', description: '需要用户关注或决策的补充表面。', reactComponent: 'Dialog', guidelines: ['标题必须明确说明主要信息或问题', '模态与 alert 类型支持 Esc 关闭，alert 仅允许按钮关闭', '页脚按钮响应标题文案，最多三个操作'] },
    { id: 'drawer', name: 'Drawer', category: '布局与集合', description: '从布局边缘滑入的次要内容表面。', reactComponent: 'Drawer', guidelines: ['支持左/右两侧滑入', '适合筛选、详情等辅助任务', '固定标题与操作页脚'] },
    { id: 'message-bar', name: 'Message bar', category: '反馈', description: '传达产品或当前表面的整体状态。', reactComponent: 'Message bar', guidelines: ['按 info/success/warning/error 分级', '错误使用 alert 角色', '可关闭但不过度打断'] },
    { id: 'toast', name: 'Toast', category: '反馈', description: '反馈刚刚执行的操作结果。', reactComponent: 'Toast', guidelines: ['无需用户立即处理时使用 Toast', '不要用于需要决策的确认（请用 Dialog）', '可附带撤销等单一操作'] },
    { id: 'tag', name: 'Tag', category: '布局与集合', description: '表示已选择的值、类别或筛选条件。', reactComponent: 'Tag', guidelines: ['支持关闭按钮移除标签', '提供 filled / outline / brand 外观', '标签文本保持简短'] },
    { id: 'tag-picker', name: 'Tag picker', category: '表单', description: '结合输入框与下拉建议来添加或自定义标签。', reactComponent: 'Tag picker', guidelines: ['支持从建议列表选择', '允许自定义输入并回车添加', '退格键可删除最后一个标签'] },
    { id: 'toolbar', name: 'Toolbar', category: '布局与集合', description: '集中提供与当前视图或任务相关的常用操作。', reactComponent: 'Toolbar', guidelines: ['使用图标按钮减少空间占用', '通过 Divider 对操作进行分组', '提供 toolbar 语义'] },
    { id: 'persona', name: 'Persona', category: '布局与集合', description: '在头像基础上展示人员姓名与上下文信息。', reactComponent: 'Persona', guidelines: ['姓名、职位与状态分层呈现', '过长文本自动截断', '状态点位于头像右下角'] },
    { id: 'rating', name: 'Rating', category: '表单', description: '收集或展示用户评分。', reactComponent: 'Rating', guidelines: ['使用星形图标表示等级', '支持只读与键盘焦点', '点击相同分数可清除'] },
    { id: 'tree', name: 'Tree', category: '导航', description: '展示具有层级关系的嵌套数据。', reactComponent: 'Tree', guidelines: ['使用 tree / treeitem 语义与 roving tabindex', '方向键移动、左右键展开或折叠、Home / End 跳转', '选中项暴露 aria-selected，禁用节点不进入焦点顺序'] },
    { id: 'carousel', name: 'Carousel', category: '布局与集合', description: '在不离开当前页面的情况下轮播内容。', reactComponent: 'Carousel', guidelines: ['提供上一项/下一项按钮', '显示当前页码指示器', '平滑过渡且遵守减少动效设置'] },
    { id: 'info-label', name: 'Info label', category: '基础', description: '带信息按钮的标签，点击显示补充说明。', reactComponent: 'Info label', guidelines: ['虚线下划线提示可交互', '弹出 Popover 显示定义或解释', '不承载复杂交互'] },
    { id: 'image', name: 'Image', category: '基础', description: '展示图片与插图，并支持加载失败回退。', reactComponent: 'Image', guidelines: ['始终提供有意义的 alt 文本', '支持 1:1 与 16:9 比例裁切', '加载失败显示文字占位'] },
  ];

  readonly iconNames = ['check', 'chevronDown', 'chevronRight', 'close', 'add', 'delete', 'edit', 'search', 'more', 'settings', 'info', 'warning', 'error', 'success', 'home', 'person', 'filter', 'calendar', 'star', 'document', 'globe', 'arrowRight'];
  readonly people = [
    { name: 'Ada Lovelace', status: 'available' as const },
    { name: 'Grace Hopper', status: 'busy' as const },
    { name: 'Alan Turing', status: 'away' as const },
    { name: 'Katherine Johnson', status: 'available' as const },
    { name: 'Linus Torvalds', status: 'offline' as const },
  ];
  readonly radioOptions: FluentOption[] = [
    { label: '开发环境', value: 'development' },
    { label: '预发布环境', value: 'staging' },
    { label: '生产环境', value: 'production' },
  ];
  readonly selectOptions: FluentOption[] = [
    { label: '中国东部', value: 'east' },
    { label: '中国北部', value: 'north' },
    { label: '东南亚', value: 'sea' },
    { label: '欧洲西部', value: 'eu' },
  ];
  readonly comboOptions: FluentOption[] = [
    { label: '北京', value: 'beijing' },
    { label: '上海', value: 'shanghai' },
    { label: '深圳', value: 'shenzhen' },
    { label: '杭州', value: 'hangzhou' },
    { label: '成都', value: 'chengdu' },
  ];
  readonly accordionItems = [
    { title: '什么是 Fluent 2？', content: 'Fluent 2 是 Microsoft 的新一代设计系统，强调清晰、温暖且以人为本的体验。', expanded: true },
    { title: '如何应用设计令牌？', content: '通过 fluentProvider 指令声明主题，所有组件自动读取 CSS 自定义属性。', expanded: false },
    { title: '支持无障碍吗？', content: '组件遵循 WAI-ARIA 模式，提供焦点环、键盘导航与语义角色。', expanded: false },
  ];
  readonly tabItems: FluentOption[] = [
    { label: '概览', value: 'overview' },
    { label: '活动', value: 'activity' },
    { label: '设置', value: 'settings' },
  ];
  readonly breadcrumbItems: FluentOption[] = [
    { label: '组件库', value: '' },
    { label: this.active(), value: '' },
  ];
  readonly breadcrumbDemo: FluentOption[] = [
    { label: '主页', value: '/' },
    { label: '资源', value: '/resources' },
    { label: '设计规范', value: '/resources/guidelines' },
  ];
  readonly navItems: FluentOption[] = [
    { label: '主页', value: 'home', description: 'home' },
    { label: '文档', value: 'docs', description: 'document' },
    { label: '设置', value: 'settings', description: 'settings' },
  ];
  readonly menuItems: FluentOption[] = [
    { label: '邮件', value: 'mail', description: 'document' },
    { label: '日历事件', value: 'event', description: 'calendar' },
    { label: '任务', value: 'task', description: 'check' },
  ];
  readonly treeNodes: FluentTreeNode[] = [
    { id: 'docs', label: '文档', icon: 'document', children: [
      { id: 'button', label: 'Button', icon: 'check' },
      { id: 'input', label: 'Input', icon: 'edit' },
      { id: 'dialog', label: 'Dialog', icon: 'info' },
    ] },
    { id: 'settings', label: '设置', icon: 'settings' },
  ];
  readonly carouselSlides = [
    'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22600%22 height=%22200%22%3E%3Crect width=%22600%22 height=%22200%22 fill=%22%230f6cbd%22/%3E%3Ctext x=%22300%22 y=%22110%22 font-family=%22Segoe UI%22 font-size=%2228%22 fill=%22white%22 text-anchor=%22middle%22%3EFluent 2 · Slide 1%3C/text%3E%3C/svg%3E',
    'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22600%22 height=%22200%22%3E%3Crect width=%22600%22 height=%22200%22 fill=%22%23107810%22/%3E%3Ctext x=%22300%22 y=%22110%22 font-family=%22Segoe UI%22 font-size=%2228%22 fill=%22white%22 text-anchor=%22middle%22%3EFluent 2 · Slide 2%3C/text%3E%3C/svg%3E',
    'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22600%22 height=%22200%22%3E%3Crect width=%22600%22 height=%22200%22 fill=%22%23c43501%22/%3E%3Ctext x=%22300%22 y=%22110%22 font-family=%22Segoe UI%22 font-size=%2228%22 fill=%22white%22 text-anchor=%22middle%22%3EFluent 2 · Slide 3%3C/text%3E%3C/svg%3E',
  ];

  sectionsByCategory(category: string): ShowcaseSection[] {
    const q = this.search().trim().toLowerCase();
    return this.sections.filter((section) =>
      section.category === category &&
      (!q || section.name.toLowerCase().includes(q) || section.description.includes(q))
    );
  }

  currentSection(): ShowcaseSection | undefined {
    return this.sections.find((section) => section.id === this.active());
  }

  toggleTheme(): void {
    this.lightTheme.update((theme) => (theme === 'light' ? 'dark' : 'light'));
  }
}
