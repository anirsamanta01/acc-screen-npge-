import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import CustomImage from './Image';
import Icon from './Icon';

const components = {
  Text,
  View,
  Image: CustomImage,
  Icon,
};

const renderComponent = (e, i, functions) => {
  const Component = components[e.name];
  if (!Component) {
    console.warn(`Component ${e.name} not found!`);
    return null;
  }
  console.log(`Component Name: ` + e?.name, e?.textContent);

  const componentProps = {
    style: e.style || {},
    // textStyle: e.textStyle || {},
    ...(e.props || {}),
  };

  //Icon / Button / textButton
  if (e.props && e.props.onPress) {
    delete componentProps.onPress;
    componentProps.onPress = functions?.[e.props.onPress];
  }

  const key = `${e.name} - ${i}`;

  return (
    <Component key={key} {...componentProps}>
      {Array.isArray(e.content) ? (
        <Account data={e.content} functions={functions} />
      ) : (
        e.textContent ?? null
      )}
    </Component>
  );
};

const Component = React.memo(({ data, functions }) => {
  if (!Array.isArray(data)) return null;
  return data.map((e, i) => renderComponent(e, i, functions));
});

const Account = ({ data, functions }) => {
  return <Component data={data} functions={functions} />;
};

// const Account = () => {
//   return (
//     <View style={styles.container}>
//       <View style={styles.innerContainer}>
//         <View style={styles.iconContainer}>
//           <Icon name="arrow-left" size={22} color={'#fff'} />
//           <Text style={styles.text}>Account</Text>
//         </View>
//         <View style={styles.iconContainer}>
//           <Icon name="cart-outline" size={22} color={'#fff'} />
//           <View style={styles.round}>
//             <Text style={styles.roundText}>3</Text>
//           </View>
//           <Icon
//             name="bell-outline"
//             size={22}
//             color={'#fff'}
//             style={styles.bellIcon}
//           />
//           <View style={styles.roundNoti}>
//             <Text style={styles.roundText}>5</Text>
//           </View>
//         </View>
//       </View>
//       <View style={styles.card}>
//         <View style={styles.profileInfo}>
//           <Image
//             source={require('../images/profilePhoto.jpg')}
//             style={styles.profileImage}
//           />
//           <Text style={styles.name}>Angelina Williamsons</Text>
//           <Text style={styles.phone}>012345678</Text>
//           <View style={styles.cardContainer}>
//             <View style={styles.iconText}>
//               <Icon
//                 name="account-outline"
//                 size={22}
//                 color={'#fff'}
//                 style={styles.icon}
//               />
//               <Text style={styles.updateProText}>Update Profile</Text>
//             </View>
//             <View style={styles.arrowRightIocn}>
//               <Icon name="arrow-right" size={20} color={'#000'} />
//             </View>
//           </View>
//           <View style={styles.cardContainer}>
//             <View style={styles.iconText}>
//               <Icon
//                 name="web"
//                 size={22}
//                 color={'#fff'}
//                 style={[styles.icon, { backgroundColor: '#2E7D32' }]}
//               />
//               <Text style={styles.updateProText}>Change Language</Text>
//             </View>
//             <View style={styles.arrowRightIocn}>
//               <Icon name="arrow-right" size={20} color={'#000'} />
//             </View>
//           </View>
//           <View style={styles.cardContainer}>
//             <View style={styles.iconText}>
//               <Icon
//                 name="map-marker"
//                 size={22}
//                 color={'#fff'}
//                 style={[styles.icon, { backgroundColor: 'deeppink' }]}
//               />
//               <Text style={styles.updateProText}>View Address</Text>
//             </View>
//             <View style={styles.arrowRightIocn}>
//               <Icon name="arrow-right" size={20} color={'#000'} />
//             </View>
//           </View>
//           <View style={styles.cardContainer}>
//             <View style={styles.iconText}>
//               <Icon
//                 name="format-list-checks"
//                 size={22}
//                 color={'#fff'}
//                 style={[styles.icon, { backgroundColor: 'skyblue' }]}
//               />
//               <Text style={styles.updateProText}>My Order</Text>
//             </View>
//             <View style={styles.arrowRightIocn}>
//               <Icon name="arrow-right" size={20} color={'#000'} />
//             </View>
//           </View>
//           <View style={styles.cardContainer}>
//             <View style={styles.iconText}>
//               <Icon
//                 name="format-quote-open"
//                 size={22}
//                 color={'#fff'}
//                 style={[styles.icon, { backgroundColor: 'darkorange' }]}
//               />
//               <Text style={styles.updateProText}>My Quote Request</Text>
//             </View>
//             <View style={styles.arrowRightIocn}>
//               <Icon name="arrow-right" size={20} color={'#000'} />
//             </View>
//           </View>
//           <View style={styles.cardContainer}>
//             <View style={styles.iconText}>
//               <Icon
//                 name="heart-multiple-outline"
//                 size={22}
//                 color={'#fff'}
//                 style={[styles.icon, { backgroundColor: 'purple' }]}
//               />
//               <Text style={styles.updateProText}>Wishlist</Text>
//             </View>
//             <View style={styles.arrowRightIocn}>
//               <Icon name="arrow-right" size={20} color={'#000'} />
//             </View>
//           </View>
//           <View style={styles.cardContainer}>
//             <View style={styles.iconText}>
//               <Icon
//                 name="wallet"
//                 size={22}
//                 color={'#fff'}
//                 style={[styles.icon, { backgroundColor: 'pink' }]}
//               />
//               <Text style={styles.updateProText}>Wallet</Text>
//             </View>
//             <View style={styles.arrowRightIocn}>
//               <Icon name="arrow-right" size={20} color={'#000'} />
//             </View>
//           </View>
//           <View style={styles.cardContainer}>
//             <View style={styles.iconText}>
//               <Icon
//                 name="message-text"
//                 size={22}
//                 color={'#fff'}
//                 style={[styles.icon, { backgroundColor: '#19bb77ff' }]}
//               />
//               <Text style={styles.updateProText}>FAQ</Text>
//             </View>
//             <View style={styles.arrowRightIocn}>
//               <Icon name="arrow-right" size={20} color={'#000'} />
//             </View>
//           </View>
//           <View style={styles.cardContainer}>
//             <View style={styles.iconText}>
//               <Icon
//                 name="share"
//                 size={22}
//                 color={'#fff'}
//                 style={[styles.icon, { backgroundColor: 'red' }]}
//               />
//               <Text style={styles.updateProText}>Share with Friends</Text>
//             </View>
//             <View style={styles.arrowRightIocn}>
//               <Icon name="arrow-right" size={20} color={'#000'} />
//             </View>
//           </View>
//         </View>
//       </View>
//     </View>
//   );
// };

export default Account;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#2E7D32',
//     padding: 20,
//   },
//   innerContainer: {
//     marginTop: 28,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   iconContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   text: {
//     color: '#fff',
//     fontSize: 16,
//     marginLeft: 10,
//   },
//   bellIcon: {
//     marginLeft: 10,
//   },
//   round: {
//     backgroundColor: 'orange',
//     borderRadius: 100,
//     paddingHorizontal: 5,
//     position: 'absolute',
//     left: 15,
//     bottom: 14,
//   },
//   roundText: {
//     fontSize: 12,
//     textAlign: 'center',
//     fontWeight: '500',
//   },
//   roundNoti: {
//     backgroundColor: 'orange',
//     borderRadius: 100,
//     paddingHorizontal: 5,
//     position: 'absolute',
//     left: 44,
//     bottom: 14,
//   },
//   card: {
//     backgroundColor: '#fff',
//     borderRadius: 8,
//     elevation: 6,
//     alignItems: 'center',
//     marginTop: 80,
//     shadowColor: '#fff',
//     opacity: 1,
//     padding: 15,
//   },
//   profileInfo: {
//     alignItems: 'center',
//     bottom: 60,
//   },
//   profileImage: {
//     width: 90,
//     height: 90,
//     resizeMode: 'contain',
//     borderRadius: 100,
//   },
//   name: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#000',
//     marginTop: 6,
//   },
//   phone: {
//     fontSize: 16,
//     color: '#000',
//     marginTop: 4,
//   },
//   cardContainer: {
//     flexDirection: 'row',
//     backgroundColor: '#f0e8e0ff',
//     justifyContent: 'space-between',
//     width: '100%',
//     paddingHorizontal: 8,
//     paddingVertical: 12,
//     borderRadius: 5,
//     borderColor: 'orange',
//     borderWidth: 1,
//     elevation: 2,
//     marginTop: 12,
//     alignItems: 'center',
//   },
//   iconText: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   icon: {
//     backgroundColor: '#439ca8ff',
//     padding: 2,
//     borderRadius: 50,
//   },
//   updateProText: {
//     fontSize: 15,
//     color: '#000',
//     marginLeft: 10,
//   },
//   arrowRightIocn: {
//     backgroundColor: '#b1adadff',
//     padding: 1,
//     borderRadius: 50,
//   },
// });
