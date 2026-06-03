import type { ReactNode } from 'react'

type FieldProps = {
  label: string
  children: ReactNode
}

type TextFieldProps = {
  label: string
  name: string
  type: string
  placeholder?: string
}

type SelectFieldProps = {
  label: string
  name: string
  placeholder: string
  options: string[]
}

type TextareaFieldProps = {
  label: string
  name: string
  placeholder: string
  rows: number
}

type Choice = {
  label: string
  value: string
}

type ChoiceGroupProps = {
  legend: string
  name: string
  inputType: 'radio' | 'checkbox'
  choices: Choice[]
}

type FormSectionProps = {
  title: string
  children: ReactNode
}

export function FormSection({ title, children }: FormSectionProps) {
  return (
    <section className="card">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

export function Field({ label, children }: FieldProps) {
  return (
    <label>
      {label}
      {children}
    </label>
  )
}

export function TextField({ label, name, type, placeholder }: TextFieldProps) {
  return (
    <Field label={label}>
      <input name={name} type={type} placeholder={placeholder} />
    </Field>
  )
}

export function SelectField({ label, name, placeholder, options }: SelectFieldProps) {
  return (
    <Field label={label}>
      <select name={name} defaultValue="">
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </Field>
  )
}

export function TextareaField({ label, name, placeholder, rows }: TextareaFieldProps) {
  return (
    <Field label={label}>
      <textarea name={name} rows={rows} placeholder={placeholder}></textarea>
    </Field>
  )
}

function ChoiceGroup({ legend, name, inputType, choices }: ChoiceGroupProps) {
  return (
    <fieldset>
      <legend>{legend}</legend>
      {choices.map((choice) => (
        <label className="inline-option" key={choice.value}>
          <input type={inputType} name={name} value={choice.value} /> {choice.label}
        </label>
      ))}
    </fieldset>
  )
}

export function RadioGroup(props: Omit<ChoiceGroupProps, 'inputType'>) {
  return <ChoiceGroup {...props} inputType="radio" />
}

export function CheckboxGroup(props: Omit<ChoiceGroupProps, 'inputType'>) {
  return <ChoiceGroup {...props} inputType="checkbox" />
}

export function TwoColumnGrid({ children }: { children: ReactNode }) {
  return <div className="grid two-cols">{children}</div>
}

export function FormActions({ children }: { children: ReactNode }) {
  return <div className="form-actions">{children}</div>
}

export function DraftButton({ children }: { children: ReactNode }) {
  return (
    <button type="button" className="ghost-btn">
      {children}
    </button>
  )
}

export function SubmitButton({ children }: { children: ReactNode }) {
  return (
    <button type="submit" className="primary-btn">
      {children}
    </button>
  )
}
