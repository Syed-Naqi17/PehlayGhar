import React, { useState, useRef } from 'react';
import { View, FlatList, Image, Dimensions, StyleSheet } from 'react-native';

const windowDimensions = Dimensions.get('window');
const width = windowDimensions.width - 48;

const ImageSlider = ({ images }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef(null);

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setActiveIndex(viewableItems[0].index);
    }
  }).current;

  const renderItem = ({ item }) => (
    <Image
      source={{ uri: item }}
      style={styles.image}
    />
  );

  const renderDotIndicators = () => {
    return images.map((_, index) => (
      <View
        key={index}
        style={[
          styles.dot,
          { backgroundColor: index === activeIndex ? '#ffffff' : '#969696' }
        ]}
      />
    ));
  };

  return (
    <View >
      <FlatList
      style={styles.imageSlider}
        ref={flatListRef}
        data={images}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
      />
      <View style={styles.dotContainer}>
        {renderDotIndicators()}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  imageSlider: {
    width: '100%',
    borderRadius: 10,
  },
  image: {
    width: width,
    height: 200,
    resizeMode: 'cover',
  },
  dotContainer: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 10,
    alignSelf: 'center',
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 4,
    marginHorizontal: 4,
    backgroundColor: '#969696',
  },
});

export default ImageSlider;