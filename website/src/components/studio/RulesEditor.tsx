'use client'
import { PlusIcon, XIcon } from 'lucide-react'
import { Button } from '~/components/ui/button'
import { IconButton } from '~/components/ui/icon-button'
import { Input } from '~/components/ui/input'
import { Flex, styled } from 'styled-system/jsx'
import type {
  FormSchemaInput,
  LogicAction,
  LogicActionType,
  LogicCondition,
  LogicOperator,
  LogicRule,
} from './form-core'
import { ACTION_TYPES, OPTION_OPERATORS } from './builder'
import { StudioSelect } from './StudioSelect'

interface Props {
  schema: FormSchemaInput
  onAdd: () => void
  onUpdate: (ruleId: string, patch: Partial<LogicRule>) => void
  onRemove: (ruleId: string) => void
}

const OPERATOR_OPTIONS = OPTION_OPERATORS.map((operator) => ({ label: operator, value: operator }))
const ACTION_OPTIONS = ACTION_TYPES.map((type) => ({ label: type, value: type }))
const MATCH_OPTIONS = [
  { label: 'ALL', value: 'all' },
  { label: 'ANY', value: 'any' },
]

export const RulesEditor = (props: Props) => {
  const { schema, onUpdate } = props
  const fields = schema.pages.flatMap((page) => page.fields)
  const rules = schema.rules ?? []
  const fieldOptions = fields.map((field) => ({
    label: field.label || field.key,
    value: field.key,
  }))

  const updateCondition = (rule: LogicRule, index: number, patch: Partial<LogicCondition>) => {
    onUpdate(rule.id, {
      conditions: rule.conditions.map((item, i) => (i === index ? { ...item, ...patch } : item)),
    })
  }

  const updateAction = (rule: LogicRule, index: number, patch: Partial<LogicAction>) => {
    onUpdate(rule.id, {
      actions: rule.actions.map((item, i) => (i === index ? { ...item, ...patch } : item)),
    })
  }

  return (
    <Flex direction="column" gap="3">
      <Flex justify="space-between" align="center">
        <styled.h3 fontSize="xs" textTransform="uppercase" letterSpacing="wider" color="fg.muted">
          Logic Rules
        </styled.h3>
        <Button size="xs" variant="outline" onClick={props.onAdd}>
          <PlusIcon size={12} />
          Aturan
        </Button>
      </Flex>
      {rules.length === 0 && (
        <styled.p
          fontSize="xs"
          color="fg.muted"
          borderWidth="1px"
          borderStyle="dashed"
          borderColor="border.default"
          borderRadius="l3"
          p="4"
          textAlign="center"
          bg="bg.subtle"
        >
          Belum ada aturan logika. Klik + Aturan untuk mengatur kondisi tampil/sembunyi field.
        </styled.p>
      )}
      {rules.map((rule) => (
        <Flex
          key={rule.id}
          direction="column"
          gap="3"
          bg="bg.subtle"
          borderWidth="1px"
          borderColor="border.default"
          borderRadius="l3"
          p="3"
        >
          <Flex gap="1.5" align="flex-end">
            <styled.div flex="1" minW="0">
              <Input
                size="xs"
                aria-label="Nama aturan"
                value={rule.name}
                onChange={(event) => onUpdate(rule.id, { name: event.target.value })}
              />
            </styled.div>
            <styled.div w="20">
              <StudioSelect
                ariaLabel="Match"
                value={rule.match}
                options={MATCH_OPTIONS}
                onChange={(match) => onUpdate(rule.id, { match: match === 'any' ? 'any' : 'all' })}
              />
            </styled.div>
            <IconButton size="xs" variant="ghost" aria-label="Hapus aturan" onClick={() => props.onRemove(rule.id)}>
              <XIcon size={12} />
            </IconButton>
          </Flex>

          <Flex direction="column" gap="1.5">
            <Flex justify="space-between" align="center">
              <styled.span fontSize="xs" color="fg.muted">
                Jika
              </styled.span>
              <Button
                size="xs"
                variant="outline"
                onClick={() =>
                  onUpdate(rule.id, {
                    conditions: [...rule.conditions, { fieldKey: fields[0]?.key ?? '', operator: 'equals', value: '' }],
                  })
                }
              >
                Kondisi
              </Button>
            </Flex>
            {rule.conditions.map((condition, index) => (
              <Flex key={index} gap="1" align="flex-end" wrap="wrap">
                <styled.div minW="24" flex="1">
                  <StudioSelect
                    ariaLabel="Field kondisi"
                    value={condition.fieldKey}
                    options={fieldOptions}
                    onChange={(fieldKey) => updateCondition(rule, index, { fieldKey })}
                  />
                </styled.div>
                <styled.div minW="24" flex="1">
                  <StudioSelect
                    ariaLabel="Operator"
                    value={condition.operator}
                    options={OPERATOR_OPTIONS}
                    onChange={(operator) =>
                      updateCondition(rule, index, {
                        operator: operator as LogicOperator,
                      })
                    }
                  />
                </styled.div>
                <styled.div minW="24" flex="1">
                  <Input
                    size="xs"
                    aria-label="Nilai kondisi"
                    placeholder="value"
                    value={String(condition.value ?? '')}
                    onChange={(event) => updateCondition(rule, index, { value: event.target.value })}
                  />
                </styled.div>
                <IconButton
                  size="xs"
                  variant="ghost"
                  aria-label="Hapus kondisi"
                  onClick={() =>
                    onUpdate(rule.id, {
                      conditions: rule.conditions.filter((_, i) => i !== index),
                    })
                  }
                >
                  <XIcon size={12} />
                </IconButton>
              </Flex>
            ))}
          </Flex>

          <Flex direction="column" gap="1.5">
            <Flex justify="space-between" align="center">
              <styled.span fontSize="xs" color="fg.muted">
                Maka
              </styled.span>
              <Button
                size="xs"
                variant="outline"
                onClick={() =>
                  onUpdate(rule.id, {
                    actions: [...rule.actions, { type: 'show', targetFieldKey: fields[0]?.key ?? '' }],
                  })
                }
              >
                Aksi
              </Button>
            </Flex>
            {rule.actions.map((action, index) => (
              <Flex key={index} gap="1" align="flex-end" wrap="wrap">
                <styled.div minW="24" flex="1">
                  <StudioSelect
                    ariaLabel="Tipe aksi"
                    value={action.type}
                    options={ACTION_OPTIONS}
                    onChange={(type) => updateAction(rule, index, { type: type as LogicActionType })}
                  />
                </styled.div>
                <styled.div minW="24" flex="1">
                  <StudioSelect
                    ariaLabel="Field target"
                    value={action.targetFieldKey}
                    options={fieldOptions}
                    onChange={(targetFieldKey) => updateAction(rule, index, { targetFieldKey })}
                  />
                </styled.div>
                <IconButton
                  size="xs"
                  variant="ghost"
                  aria-label="Hapus aksi"
                  onClick={() =>
                    onUpdate(rule.id, {
                      actions: rule.actions.filter((_, i) => i !== index),
                    })
                  }
                >
                  <XIcon size={12} />
                </IconButton>
              </Flex>
            ))}
          </Flex>
        </Flex>
      ))}
    </Flex>
  )
}
