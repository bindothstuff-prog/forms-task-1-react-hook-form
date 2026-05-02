import { useRef, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'

import { Email, Password, ConfirmPassword } from '../fields'
import { SubmitButton } from './submit-button'

const sendFormData = (formData) => {
  console.log("Данные отправлены:", formData)
}

const formSchema = yup.object().shape({
  email: yup.string()
    .required('Обязательное поле')
    .matches(/^[\w@.-]*$/, 'Неверный Email. Допустимые символы: буквы, цифры, _, @, -, .')
    .min(3, 'Email должен быть не меньше 3 символов'),
  password: yup.string()
    .required('Обязательное поле')
    .matches(/^[\w_]*$/, 'Неверный пароль. Допустимые символы: буквы, цифры, _')
    .max(20, 'Пароль должен быть не больше 20 символов')
    .min(3, 'Пароль должен быть не меньше 3 символов'),
  confirmPassword: yup.string()
    .required('Обязательное поле')
    .oneOf([yup.ref('password')], 'Пароли не совпадают')
})

export const Form = () => {
  const submitButtonRef = useRef(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    resolver: yupResolver(formSchema),
    mode: 'onChange',
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: ''
    }
  })

  useEffect(() => {
    if (isValid) {
      submitButtonRef.current?.focus()
    }
  }, [isValid])

  return (
    <form onSubmit={handleSubmit(sendFormData)}>

      <Email
        error={errors.email?.message}
        {...register('email')}
      />

      <Password
        error={errors.password?.message}
        {...register('password')}
      />

      <ConfirmPassword
        error={errors.confirmPassword?.message}
        {...register('confirmPassword')}
      />

      <SubmitButton ref={submitButtonRef} disabled={!isValid} />
    </form>
  )
}
