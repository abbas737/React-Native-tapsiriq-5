import { Image, Text, TouchableOpacity, View } from 'react-native'

import { useRouter } from 'expo-router'

const ProductCard = ({item}) => {
  const router = useRouter()

  return (
    <TouchableOpacity onPress={() => {
      router.push({pathname: '/details', params: {id: item.id}})
    }}>
     <View className='p-4 items-center border border-zinc-300 m-2 rounded-lg relative'>
         <Text className='absolute right-3 top-3 bg-red-500 text-white font-bold px-2 rounded-lg'>{item.price}</Text>
       <Image source={{uri: item?.thumbnail}} className='size-[150px]'/>
       <Text className='text-xl font-medium'>{item?.title}</Text>
      
      </View>
    </TouchableOpacity>
  )
}

export default ProductCard

