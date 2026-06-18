import { Image, ScrollView, Text, View } from 'react-native'
import { useLocalSearchParams } from 'expo-router'
import { useEffect, useState } from 'react'
import { FlashList } from '@shopify/flash-list'
import ReviewsCard from '@/components/ReviewsCard'
import { StyledText, StyledView } from '@/components/StyledComponents';
import { useMMKVBoolean } from 'react-native-mmkv'


const Details = () => {
  const [loading, setLoading] = useState(false)
  const {id} = useLocalSearchParams()
  const [item, setItem] = useState({})
  const [darkmode, setDarkmode] = useMMKVBoolean('darkmode')

  const getItemDetails = async () => {
    setLoading(true)
    try {
      const res = await fetch(`https://dummyjson.com/products/${id}`)
      const data = await res.json()


      setItem(data)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getItemDetails()
  }, [id])

  if(loading) return <StyledText>loading...</StyledText>


  return (
    !Object.keys(item).length ? <StyledText>No item found</StyledText>
    :
    <StyledView className='flex-1'>
      <Image resizeMode='contain' className='w-full h-[300px]' source={{uri: item.images[0]}}/>
      <View className='p-5'>
        <StyledText className='bg-black text-white px-3 py-1 w-32 text-center mb-2 rounded'>{item.category}</StyledText>
        <StyledText className='text-2xl mb-3 font-medium'>{item.title}</StyledText>
        <StyledText className='text-zinc-400'>{item.description}</StyledText>
        <StyledText className='text-red-600 text-3xl mt-4'>{item.price}</StyledText>
        <StyledText className='text-red-600 text-3xl my-4'>{item.Comments}</StyledText>

        
        <FlashList scrollEnabled={false} ListHeaderComponent={() => <StyledText className='text-lg'>Comments</StyledText>} contentContainerStyle={{gap: 10 }} ListEmptyComponent={() => <StyledText>empty</StyledText>} renderItem={({item}) => <ReviewsCard item={item}/>} data={item.reviews}/>
       

      </View>
    </StyledView>
  )
}

export default Details

