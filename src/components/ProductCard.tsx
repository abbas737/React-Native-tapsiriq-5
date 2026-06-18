import { Image, Text, TouchableOpacity, View } from 'react-native'
import { useRouter } from 'expo-router'
import { StyledText, StyledView } from '@/components/StyledComponents';
import { useMMKVBoolean } from 'react-native-mmkv' 


const ProductCard = ({item}) => {
  const router = useRouter()
  const [darkmode, setDarkmode] = useMMKVBoolean('darkmode')

  return (
    <TouchableOpacity onPress={() => {
      router.push({pathname: '/details', params: {id: item.id}})
    }}>
     <StyledView className='p-4 items-center border border-zinc-300 m-2 rounded-lg relative'>
         <StyledText className='absolute right-3 top-3 bg-red-500 text-white font-bold px-2 rounded-lg'>{item.price}</StyledText>
       <Image source={{uri: item?.thumbnail}} className='size-[150px]'/>
       <StyledText className='text-xl font-medium'>{item?.title}</StyledText>
       
      </StyledView>
    </TouchableOpacity>
  )
}

export default ProductCard

