import { Text, View } from 'react-native'
import Ionicons from '@expo/vector-icons/Ionicons'


const ReviewsCard = ({item}) => {
  return (
    <View className='bg-white p-3 rounded-lg'>
      <View className='flex-row'>
        {Array.from({ length: item.rating}, (_, index) => <Ionicons color={'orange'} name='star'/>)}
        {Array.from({ length: 5 - item.rating}, (_, index) => <Ionicons name='star'/>)}
      </View>
      <Text>{item.Comment}</Text>
      <Text>{item.reviewername}</Text>
      <Text>{item.date}</Text>
    </View>
  )
}

export default ReviewsCard

