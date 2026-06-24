# 表单模式

## 后端表单（React + shadcn/ui）

```tsx
// 使用 shadcn/ui 的 Form 组件
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

<Form {...form}>
  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
    <FormField
      control={form.control}
      name="location"
      render={({ field }) => (
        <FormItem>
          <FormLabel>监测点位置</FormLabel>
          <FormControl>
            <Input placeholder="例：凌云谷北坡" {...field} />
          </FormControl>
          <FormMessage />  {/* 错误信息自动显示 */}
        </FormItem>
      )}
    />
    <Button type="submit">提交</Button>
  </form>
</Form>
```

## 前端表单（Vue + @nuxt/ui）

```vue
<UForm :schema="schema" :state="state" @submit="onSubmit" class="space-y-4">
  <UFormField label="监测点位置" name="location">
    <UInput v-model="state.location" placeholder="例：凌云谷北坡" />
  </UFormField>

  <UFormField label="风险等级" name="riskLevel">
    <USelect v-model="state.riskLevel" :options="riskOptions" />
  </UFormField>

  <UButton type="submit" color="primary" block>提交</UButton>
</UForm>
```

## 错误状态样式

```tsx
// 后端：FormMessage 自动处理，手动时：
<p className="text-sm text-error mt-1">此字段为必填项</p>

// 输入框错误边框（shadcn 自动处理，手动时）：
<input className="border-error focus-visible:ring-error" />
```

## 禁用状态

```tsx
// 按钮禁用
<Button disabled>提交中...</Button>
// 禁用样式由 shadcn 处理，不需要手动写 opacity-50

// 加载状态
<Button disabled>
  <Loader2 className="size-4 animate-spin mr-2" />
  提交中...
</Button>
```
