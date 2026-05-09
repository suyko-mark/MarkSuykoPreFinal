import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const numbers = [1, 2, 3, 4, 5, 6, 7, 8];

type CardType = {
  id: number;
  value: number;
};

export default function HomeScreen() {
  const [cards, setCards] = useState<CardType[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matchedCards, setMatchedCards] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [openedBefore, setOpenedBefore] = useState<number[]>([]);
  const [disabled, setDisabled] = useState(false);

  useEffect(() => {
    startGame();
  }, []);

  const shuffleArray = (array: CardType[]) => {
    return array.sort(() => Math.random() - 0.5);
  };

  const startGame = () => {
    const duplicated = [...numbers, ...numbers];

    const shuffled = shuffleArray(
      duplicated.map((num, index) => ({
        id: index,
        value: num,
      }))
    );

    setCards(shuffled);
    setFlippedCards([]);
    setMatchedCards([]);
    setScore(0);
    setMoves(0);
    setOpenedBefore([]);
    setDisabled(false);
  };

  const handleFlip = (card: CardType) => {
    if (
      disabled ||
      flippedCards.length === 2 ||
      flippedCards.includes(card.id) ||
      matchedCards.includes(card.value)
    ) {
      return;
    }

    // Deduct -1 if card already opened before
    if (openedBefore.includes(card.id)) {
      setScore((prev) => prev - 1);
    } else {
      setOpenedBefore((prev) => [...prev, card.id]);
    }

    const updatedFlipped = [...flippedCards, card.id];
    setFlippedCards(updatedFlipped);

    if (updatedFlipped.length === 2) {
      setDisabled(true);
      setMoves((prev) => prev + 1);

      const firstCard = cards.find(
        (c) => c.id === updatedFlipped[0]
      );

      const secondCard = cards.find(
        (c) => c.id === updatedFlipped[1]
      );

      if (
        firstCard &&
        secondCard &&
        firstCard.value === secondCard.value
      ) {
        setMatchedCards((prev) => [
          ...prev,
          firstCard.value,
        ]);

        // +20 points per pair
        setScore((prev) => prev + 20);

        setTimeout(() => {
          setFlippedCards([]);
          setDisabled(false);
        }, 500);
      } else {
        setTimeout(() => {
          setFlippedCards([]);
          setDisabled(false);
        }, 1000);
      }
    }
  };

  const isFlipped = (card: CardType) => {
    return (
      flippedCards.includes(card.id) ||
      matchedCards.includes(card.value)
    );
  };

  const getColor = (value: number) => {
    const colors: { [key: number]: string } = {
      1: "#ef4444",
      2: "#65a30d",
      3: "#f59e0b",
      4: "#8b5cf6",
      5: "#2563eb",
      6: "#ec4899",
      7: "#0891b2",
      8: "#b45309",
    };

    return colors[value];
  };

  const allMatched = matchedCards.length === 8;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>
        Memory Card Game
      </Text>

      {/* Score and Moves */}
      <View style={styles.infoContainer}>
        <View style={styles.infoBox}>
          <Text style={styles.label}>
            ⭐ Score
          </Text>

          <Text style={styles.infoValue}>
            {score}
          </Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.label}>
            🔄 Moves
          </Text>

          <Text style={styles.infoValue}>
            {moves}
          </Text>
        </View>
      </View>

      {/* Grid */}
      <View style={styles.grid}>
        {cards.map((card) => (
          <TouchableOpacity
            key={card.id}
            style={styles.card}
            activeOpacity={0.8}
            disabled={disabled}
            onPress={() => handleFlip(card)}
          >
            <Text
              style={[
                styles.cardText,
                {
                  color: isFlipped(card)
                    ? getColor(card.value)
                    : "transparent",
                },
              ]}
            >
              {card.value}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Congratulations */}
      {allMatched && (
        <View style={styles.successBox}>
          <Text style={styles.successTitle}>
            🎉 Congratulations!
          </Text>

          <Text style={styles.successText}>
            You matched all the cards!
          </Text>
        </View>
      )}

      {/* Restart */}
      <TouchableOpacity
        style={styles.button}
        onPress={startGame}
      >
        <Text style={styles.buttonText}>
          ↻ Restart Game
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    alignItems: "center",
    paddingTop: 50,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#111",
  },

  infoContainer: {
    flexDirection: "row",
    gap: 15,
    marginBottom: 20,
  },

  infoBox: {
    backgroundColor: "#fff",
    width: 130,
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
    elevation: 3,
  },

  label: {
    fontSize: 16,
    color: "#666",
  },

  infoValue: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2563eb",
  },

  grid: {
    width: "90%",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  card: {
    width: "23%",
    aspectRatio: 1,
    backgroundColor: "#fff",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    elevation: 2,
  },

  cardText: {
    fontSize: 40,
    fontWeight: "bold",
  },

  successBox: {
    width: "90%",
    backgroundColor: "#dcfce7",
    padding: 20,
    borderRadius: 15,
    marginTop: 20,
    alignItems: "center",
  },

  successTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#166534",
  },

  successText: {
    fontSize: 16,
    marginTop: 5,
    color: "#166534",
  },

  button: {
    width: "90%",
    backgroundColor: "#2563eb",
    padding: 18,
    borderRadius: 15,
    marginTop: 20,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
});