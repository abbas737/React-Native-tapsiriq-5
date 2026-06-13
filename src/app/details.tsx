import { Image, ScrollView, Text, View } from 'react-native'
import { useLocalSearchParams } from 'expo-router'
import { useEffect, useState } from 'react'
import { FlashList } from '@shopify/flash-list'
import ReviewsCard from '@/components/ReviewsCard'


const Details = () => {
  const [loading, setLoading] = useState(false)
  const {id} = useLocalSearchParams()
  const [item, setItem] = useState({})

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

  if(loading) return <Text>loading...</Text>


  return (
    !Object.keys(item).length ? <Text>No item found</Text>
    :
    <ScrollView className='flex-1'>
      <Image resizeMode='contain' className='w-full h-[300px]' source={{uri: item.images[0]}}/>
      <View className='p-5'>
        <Text className='bg-black text-white px-3 py-1 w-32 text-center mb-2 rounded'>{item.category}</Text>
        <Text className='text-2xl mb-3 font-medium'>{item.title}</Text>
        <Text className='text-zinc-400'>{item.description}</Text>
        <Text className='text-red-600 text-3xl mt-4'>{item.price}</Text>
        <Text className='text-red-600 text-3xl my-4'>{item.commit}</Text>

        
        <FlashList scrollEnabled={false} ListHeaderComponent={() => <Text className='text-lg'>Comments</Text>} contentContainerStyle={{gap: 10 }} ListEmptyComponent={() => <Text>empty</Text>} renderItem={({item}) => <ReviewsCard item={item}/>} data={item.reviews}/>
       

      </View>
    </ScrollView>
  )
}

export default Details

