import { Text, TouchableOpacity, View } from 'react-native'
import { useMMKVBoolean } from 'react-native-mmkv' 
import { StyledText, StyledView } from '@/components/StyledComponents'

const Profile = () => {
  const [darkmode, setDarkmode] = useMMKVBoolean('darkmode')
  return (
    <StyledView>
      <TouchableOpacity onPress={() => {
        setDarkmode(prevState => !prevState)
      }} className='bg-black py-4 rounded-xl'>
        <Text className='text-white text-center'>{ darkmode ? "Disable" : "Enable"} Darkmode</Text>
      </TouchableOpacity>
    </StyledView>
  )
}

export default Profile

