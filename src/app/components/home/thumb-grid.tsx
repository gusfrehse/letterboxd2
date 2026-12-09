import { View, FlatList, StyleSheet, Text, Image } from 'react-native';

type PosterData = { title: string; poster_img: string };

// mock data
const DATA: PosterData[] = [
  {
    title: "Friends",
    poster_img: "https://resizing.flixster.com/upctt45UJeZXgGQ1bSORqZTJGOQ=/164x246/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p183931_b_v8_ac.jpg",
  },
  {
    title: "Os Simpsons",
    poster_img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEy5NyfScMt1X06GQSGzRgJl_w6vgQAxYNGgleN8SvTw&s=10",
  },
  {
    title: "How I Met Your Mother",
    poster_img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTotrEOvHQ97upq_vX6JUNuUFmc72evmKpti3NlokoVQ&s=10",
  },
  {
    title: "Seinfeld",
    poster_img: "https://m.media-amazon.com/images/M/MV5BMmRjNjZjN2ItN2FkYi00ZDg0LWExN2EtMTU2ODUwNWU1M2NhXkEyXkFqcGc@._V1_.jpg",
  },
  {
    title: "The Office",
    poster_img: "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak%3D/v3/t/assets/p7893514_b_v12_ah.jpg",
  },
  {
    title: "Brooklyn Nine-Nine",
    poster_img: "https://image.tmdb.org/t/p/original/rFTibDtQ8IlvwuVcJJSeBv0yaoo.jpg",
  },
  {
    title: "The Big Bang Theory",
    poster_img: "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak%3D/v3/t/assets/p185554_b_v8_bk.jpg",
  },
  {
    title: "Modern Family",
    poster_img: "https://www.impawards.com/tv/posters/modern_family_ver4_xxlg.jpg",
  },
  {
    title: "Parks and Recreation",
    poster_img: "https://image.tmdb.org/t/p/original/quEidXaZoMV0UWpFK77c5Dm0vQy.jpg",
  },
  {
    title: "Community",
    poster_img: "https://www.impawards.com/tv/posters/community_ver3_xlg.jpg",
  },
  {
    title: "The Good Place",
    poster_img: "https://www.cinematographe.it/wp-content/uploads/2018/08/The-Good-Place-1.jpg",
  },
  {
    title: "That '70s Show",
    poster_img: "https://media.senscritique.com/media/000006478473/0/that_70s_show.jpg",
  },
  {
    title: "Arrested Development",
    poster_img: "https://flxt.tmsimg.com/assets/p184931_b_v12_ag.jpg",
  },
  {
    title: "It's Always Sunny in Philadelphia",
    poster_img: "https://image.pmgstatic.com/cache/resized/w663/files/images/film/posters/168/089/168089590_svd83t.png",
  },
  {
    title: "Family Guy",
    poster_img: "https://www.impawards.com/tv/posters/family_guy_ver23_xlg.jpg",
  },
  {
    title: "South Park",
    poster_img: "https://image.tmdb.org/t/p/original/ka1ilKJLUkNvirukSAASEcufNFK.jpg",
  },
];

const Item = ({ title, poster_img }: PosterData) => {
  return (
    <View style={styles.item}>
      <Image
        style={styles.posterImage}
        source={{
          uri: poster_img,
        }}
      />
      <Text numberOfLines={2}>{title}</Text>
    </View>
  );
}

const ThumbGrid = () => {
  const renderItem = ({ item }: { item: PosterData }) => {
    return (
      <Item {...item} />
    );
  };

  return (
    <FlatList
      key={8}
      data={DATA}
      renderItem={renderItem}
      numColumns={3}
      columnWrapperStyle={styles.gridRow}
      contentContainerStyle={styles.gridContainer}
    />
  );
}

const styles = StyleSheet.create({
  item: {
    width: '30%',
  },
  posterImage: {
    width: '100%',
    aspectRatio: 2 / 3,
    borderRadius: 2,
    overflow: 'hidden',
  },
  gridRow: {
    justifyContent: 'space-around'
  },
  gridContainer: {
    rowGap: 10
  },
});

export default ThumbGrid;

