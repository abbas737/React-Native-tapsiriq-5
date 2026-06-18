import { View } from 'react-native'
import Ionicons from '@expo/vector-icons/Ionicons'
import { StyledText, StyledView } from '@/components/StyledComponents';


const ReviewsCard = ({item}) => {
  return (
    <StyledView className=' p-3 rounded-lg'>
      <View className='flex-row'>
        {Array.from({ length: item.rating}, (_, index) => <Ionicons color={'orange'} name='star'/>)}
        {Array.from({ length: 5 - item.rating}, (_, index) => <Ionicons name='star'/>)}
      </View>
      <StyledText>{item.Comment}</StyledText>
      <StyledText>{item.reviewername}</StyledText>
      <StyledText>{item.date}</StyledText>
    </StyledView>
  )
}

export default ReviewsCard

