import { useRouter } from 'expo-router'
import { Text, TouchableOpacity, View, TextInput} from 'react-native'
import React, {useState} from 'react'


const Register = () => {
   const [step, setStep] = useState(1)
  const router = useRouter() 
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    phone: '',
    email: '',
    password: '',
  })

  const [errors, setErrors] = useState({
    name: '',
    surname: '',
    phone: '',
    email: '',
    password: '',
  })


  const handleInput = (key, value) => {
      setFormData(prevState => ({
        ...prevState,
        [key]: value
      }))
  }

  const handleValidation = () => {
     setErrors({
          name: '',
          surname: '',
          phone: '',
          email: '',
          password: '',
        })

    if(!formData.name) setErrors(prevState => ({...prevState, name: 'Name is missing'}))
    if(!formData.surname) setErrors(prevState => ({...prevState, surname: 'Surname is missing'}))
    if(!formData.phone) setErrors(prevState => ({...prevState, phone: 'number is missing'}))
   
    if(step === 2){
        if(!formData.email.includes('@')) setErrors(prevState => ({...prevState, email: 'email is invalid'}))
        if(formData.password.length < 8) setErrors(prevState => ({...prevState, password: 'password must be at least 8 characters'}))
    }

    return !(errors.email && errors.name && errors.password && errors.surname && errors.phone)
  }

  return (
    <View className='flex-1 px-5 pt-12 gap-4'>
      {
        step === 1 ? <> 
      <View>    
           <Text className='mb-1'>Name:</Text>
          <TextInput onChangeText={(text) => {
            handleInput("name", text)
          }} value={formData.name} placeholder='Enter your name' className='border border-zinc-400 pl-3'/>
          <Text className='text-red-700'>{errors.name}</Text>
      </View>

      <View>    
           <Text className='mb-1'>Surname:</Text>
          <TextInput onChangeText={(text) => {
            handleInput("surname", text)
          }} value={formData.surname} placeholder='Enter your surname' className='border border-zinc-400 pl-3'/>
          <Text className='text-red-700'>{errors.surname}</Text>
      </View>

       <View>    
           <Text className='mb-1'>Phone:</Text>
          <TextInput onChangeText={(text) => {
            handleInput("phone", text)
          }} value={formData.phone} inputMode='tel' placeholder='Enter your number' className='border border-zinc-400 pl-3'/>
          <Text className='text-red-700'>{errors.phone}</Text>
      </View>
      </> :

      <>
      <View>
        <Text className='mb-1'>Email:</Text>
          <TextInput onChangeText={(text) => {
            handleInput("email", text)
          }} value={formData.email} inputMode='email' placeholder='Enter your email' className='border border-zinc-400 pl-3'/>
          <Text className='text-red-700'>{errors.email}</Text>
      </View>

      <View>    
           <Text className='mb-1'>Password:</Text>
          <TextInput onChangeText={(text) => {
            handleInput("password", text)
          }} value={formData.password} placeholder='Enter your password' className='border border-zinc-400 pl-3'/>
          <Text className='text-red-700'>{errors.password}</Text>
      </View></>
      }

      

      <TouchableOpacity onPress={() => {
       
        handleValidation()

        if(step === 1 && formData.name && formData.surname && formData.phone){
          setStep(2)
        }

        if(step === 2){
          console.log(formData)
        }
        
      }} className='bg-green-400 py-4 rounded'>
        <Text className='text-white text-center font-medium text-lg '>{step === 1 ? "Next" : "Submit"}</Text>
      </TouchableOpacity>
    </View>
  )
}


export default Register

