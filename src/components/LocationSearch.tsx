// import React from 'react';
// import { View, Text, StyleSheet } from 'react-native';
// import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
// import FontAwesome from '@react-native-vector-icons/fontawesome';

// interface Props {
//   onSelect: (data: any) => void;
// }

// const LocationSearch: React.FC<Props> = ({ onSelect }) => {
//   return (
//     <View>
//       <GooglePlacesAutocomplete
//         placeholder="Search for area, street name"
//         fetchDetails
//         onPress={(data, details = null) => {
//           onSelect(data);
//         }}
//         query={{
//           key: 'YOUR_GOOGLE_MAPS_API_KEY',
//           language: 'en',
//           components: 'country:in',
//         }}
//         styles={{
//           container: styles.container,
//           textInputContainer: styles.inputContainer,
//           textInput: styles.input,
//           listView: styles.listView,
//           row: styles.row,
//           description: styles.description,
//         }}
//         renderLeftButton={() => (
//           <FontAwesome name="search" size={18} color="#9B9B9B" style={{ marginLeft: 10 }} />
//         )}
//       />
//     </View>
//   );
// };
// const styles = StyleSheet.create({
//   container: {
//     flex: 0,
//   },

//   inputContainer: {
//     borderWidth: 2.5,
//     borderColor: '#c4aaffea',
//     borderRadius: 17,
//     height: 60,
//     alignItems: 'center',
//     paddingHorizontal: 6,
//     backgroundColor: '#fff',
//   },

//   input: {
//     fontSize: 18,
//     color: '#333',
//     marginLeft: 6,
//   },

//   listView: {
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     marginTop: 6,
//   },

//   row: {
//     paddingVertical: 14,
//     paddingHorizontal: 16,
//   },

//   description: {
//     fontSize: 16,
//     color: '#000',
//   },
// });

// export default LocationSearch;
