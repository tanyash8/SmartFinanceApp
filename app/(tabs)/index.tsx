import React, { useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function SmartFinanceApp() {
  const [balance, setBalance] = useState(50);
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [question, setQuestion] = useState({
    text: "",
    correctAnswer: 0,
    options: [] as number[],
    hint: "",
    imageUrl: "",
    levelBadge: "",
  });

  const generateQuestionByLevel = (currentLevel: number) => {
    let text = "";
    let correctAnswer = 0;
    let hint = "";
    let imageUrl = "";
    let levelBadge = "";
    let wrong1 = 0;
    let wrong2 = 0;

    if (currentLevel === 1) {
      levelBadge = "рівень 1: ПОЧАТКІВЕЦЬ 🌱";
      const storyType = Math.floor(Math.random() * 3);

      if (storyType === 0) {
        const pocketMoney = Math.floor(Math.random() * 6) * 10 + 30; // 30, 40...80
        const gift = 25;
        correctAnswer = pocketMoney + gift;
        text = `Тобі виділили ${pocketMoney} монет на кишенькові витрати, а дідусь пригостив і додав ще ${gift} монет. Скільки грошей тепер лежить у твоєму гаманці?`;
        hint = `${pocketMoney} + ${gift}`;
        // Картинка: Гаманець з монетами
        imageUrl =
          "https://img.freepik.com/free-vector/hand-holding-purse-with-cash-coins_74855-11029.jpg";
      } else if (storyType === 1) {
        const start = 90;
        const spend = Math.floor(Math.random() * 4) * 10 + 20; // 20, 30, 40, 50
        correctAnswer = start - spend;
        text = `У тебе було ${start} монет. В автоматі з ласощами ти купив пачку корисних горішків за ${spend} монет. Яку решту монетами має повернути автомат?`;
        hint = `${start} - ${spend}`;
        // Картинка: Вендинговий автомат з їжею
        imageUrl =
          "https://img.freepik.com/free-vector/vending-machine-with-snacks-drinks_74855-5246.jpg";
      } else {
        const box1 = 35;
        const box2 = 45;
        correctAnswer = box1 + box2;
        text = `Ти збираєш монети на дві цілі: на нову книжку відкладено ${box1} монет, а на настільну гру — ${box2} монет. Яка загальна сума твоїх заощаджень?`;
        hint = `${box1} + ${box2}`;
        // Картинка: Класична свинка-скарбничка
        imageUrl =
          "https://img.freepik.com/free-vector/piggy-bank-with-coins_23-2147514336.jpg";
      }
      wrong1 = correctAnswer + 10;
      wrong2 = correctAnswer - 5;
    } else if (currentLevel === 2) {
      levelBadge = "рівень 2: ЮНИЙ ФІНАНСИСТ 💼";
      const storyType = Math.floor(Math.random() * 3);

      if (storyType === 0) {
        const itemPrice = Math.floor(Math.random() * 5) + 15; // 15-19
        const count = 3;
        correctAnswer = itemPrice * count;
        text = `Ти хочеш купити набір з ${count} стікерпаків для прикрашання блокнота. Один стікерпак коштує ${itemPrice} монет. Скільки всього грошей тобі знадобиться?`;
        hint = `${itemPrice} помножити на ${count}`;
        // Картинка: Канцелярія, блокноти та стікери
        imageUrl =
          "https://img.freepik.com/free-vector/hand-drawn-notebook-back-to-school_23-2148601614.jpg";
      } else if (storyType === 1) {
        const goal = 120;
        const current = 85;
        correctAnswer = goal - current;
        text = `Квиток на крутий мультфільм у кінотеатрі коштує ${goal} монет. Зараз у тебе є ${current} монет. Скільки ще монет тобі потрібно накопичити?`;
        hint = `${goal} - ${current}`;
        // Картинка: Кінотеатр, попкорн та квитки
        imageUrl =
          "https://img.freepik.com/free-vector/cinema-theater-hall-with-blank-screen_107791-3820.jpg";
      } else {
        const totalCoins = 80;
        correctAnswer = totalCoins / 2;
        text = `Ти назбирав ${totalCoins} монет і вирішив половину цієї суми віддати на благодійність для допомоги притулку тварин. Скільки монет ти задонатиш?`;
        hint = `Поділи суму ${totalCoins} навпіл (на 2)`;
        // Картинка: Милі домашні тварини (собака і кіт)
        imageUrl =
          "https://img.freepik.com/free-vector/group-of-cute-pets_23-2148154109.jpg";
      }
      wrong1 = correctAnswer + 15;
      wrong2 = correctAnswer - 10;
    } else {
      levelBadge = "рівень 3: КІБЕР-МАГІСТР 👑";
      const storyType = Math.random() > 0.5;

      if (storyType) {
        const initial = 200;
        const subPrice = 45;
        const months = 2;
        correctAnswer = initial - subPrice * months;
        text = `Твій місячний бюджет становить ${initial} монет. Ти підключив підписку на освітню музичну платформу, яка коштує ${subPrice} монет на місяць. Скільки грошей у тебе залишиться після 2 місяців користування?`;
        hint = `Спочатку дізнайся вартість підписки за 2 місяці (${subPrice} * 2), а потім відніми її від ${initial}`;
        // Картинка: Смартфон з навушниками та музичним плеєром
        imageUrl =
          "https://img.freepik.com/free-vector/music-player-app-interface-template_23-2148532297.jpg";
      } else {
        const cost = 50;
        correctAnswer = 0;
        text = `На екрані з'явився банер: "Твій телефон заблоковано! Сплати штраф ${cost} монет на цей рахунок, і ми надішлемо пароль розблокування". Скільки монет варто перевести, щоб безпечно повернути доступ?`;
        hint = `Нічого не переводь! Це вірус-вимагач. Потрібно звернутися до батьків або перезавантажити систему. Правильна відповідь — 0 монет.`;
        // Картинка: Екран блокування, хакер, кібербезпека
        imageUrl =
          "https://img.freepik.com/free-vector/hacker-activity-concept-gradient-style_23-2148532338.jpg";
      }
    }

    const options = [correctAnswer, wrong1, wrong2]
      .filter((value, index, self) => self.indexOf(value) === index)
      .sort(() => Math.random() - 0.5);

    setQuestion({ text, correctAnswer, options, hint, imageUrl, levelBadge });
  };

  useEffect(() => {
    generateQuestionByLevel(level);
  }, []);

  const getStatusName = (lvl: number) => {
    if (lvl === 1) return "Початківець 🌱";
    if (lvl === 2) return "Юний Фінансист 💼";
    return "Кібер-Магістр 👑";
  };

  const handleAnswer = (selectedAnswer: number) => {
    if (selectedAnswer === question.correctAnswer) {
      const newScore = score + 1;
      setScore(newScore);
      const reward = level * 10;
      setBalance(balance + reward);

      const nextLevel = Math.floor(newScore / 5) + 1;

      if (nextLevel > level) {
        setLevel(nextLevel);
        alert(
          `🥳 Чудово! Новий статус: ${getStatusName(nextLevel)}. Твої фінансові горизонти розширюються!`,
        );
        generateQuestionByLevel(nextLevel);
      } else {
        alert(`🎉 Правильна фінансова стратегія! +${reward} монет.`);
        generateQuestionByLevel(level);
      }
    } else {
      const penalty = level * 5;
      setBalance(balance - penalty > 0 ? balance - penalty : 0);
      alert(
        `❌ Не зовсім точно. Втрачено ${penalty} монет. Підказка: ${question.hint}`,
      );
    }
  };

  const progressPercent = ((score % 5) / 5) * 100;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>SmartFinance Guide</Text>
        <Text style={styles.subtitle}>Статус: {getStatusName(level)}</Text>

        <View style={styles.progressBarBackground}>
          <View
            style={[styles.progressBarFill, { width: `${progressPercent}%` }]}
          />
        </View>
        <Text style={styles.progressText}>
          Задач до наступного етапу: {score % 5} / 5
        </Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Мій баланс</Text>
          <Text style={styles.statValue}>{balance} 🪙</Text>
        </View>
        <View style={[styles.statCard, { borderColor: "#a855f7" }]}>
          <Text style={styles.statLabel}>Пройдено квестів</Text>
          <Text style={styles.statValue}>{score} 🏆</Text>
        </View>
      </View>

      <View style={styles.questCard}>
        {question.imageUrl ? (
          <Image
            source={{ uri: question.imageUrl }}
            style={styles.questImage}
            resizeMode="cover"
          />
        ) : null}

        <View
          style={[
            styles.badge,
            {
              backgroundColor:
                level === 1 ? "#10b981" : level === 2 ? "#38bdf8" : "#a855f7",
            },
          ]}
        >
          <Text style={styles.badgeText}>
            {question.levelBadge.toUpperCase()}
          </Text>
        </View>

        <Text style={styles.questDescription}>{question.text}</Text>

        <View style={styles.optionsContainer}>
          {question.options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={styles.optionButton}
              onPress={() => handleAnswer(option)}
            >
              <Text style={styles.buttonText}>{option} монет</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View
        style={[
          styles.questCard,
          { borderLeftColor: "#f87171", paddingTop: 15 },
        ]}
      >
        <Text
          style={[
            styles.questTitle,
            { color: "#f87171", paddingHorizontal: 20 },
          ]}
        >
          Урок кібербезпеки 🛡️
        </Text>
        <Text style={[styles.questDescription, { marginTop: 5 }]}>
          {level === 1 &&
            "Уважно перераховуй решту біля каси або терміналу. Гроші люблять точність!"}
          {level === 2 &&
            "Ділити гроші на благодійність або корисні хобі — ознака успішної людини."}
          {level >= 3 &&
            "Віруси-вимагачі розраховують на твій страх. Пам'ятай: шахраям ніколи не можна платити!"}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#020617", padding: 20 },
  header: { marginTop: 40, marginBottom: 25 },
  title: { fontSize: 32, fontWeight: "bold", color: "#10b981" },
  subtitle: { fontSize: 18, color: "#38bdf8", marginTop: 5, fontWeight: "600" },
  progressBarBackground: {
    width: "100%",
    height: 8,
    backgroundColor: "#1e293b",
    borderRadius: 4,
    marginTop: 12,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#10b981",
    borderRadius: 4,
  },
  progressText: {
    color: "#64748b",
    fontSize: 13,
    marginTop: 5,
    textAlign: "right",
  },
  statsContainer: { flexDirection: "row", gap: 15, marginBottom: 20 },
  statCard: {
    flex: 1,
    backgroundColor: "#1e293b",
    padding: 15,
    borderRadius: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#38bdf8",
  },
  statLabel: { color: "#94a3b8", fontSize: 14, marginBottom: 5 },
  statValue: { color: "#f8fafc", fontSize: 24, fontWeight: "bold" },
  questCard: {
    backgroundColor: "#0f172a",
    borderRadius: 20,
    marginBottom: 20,
    borderLeftWidth: 5,
    borderLeftColor: "#10b981",
    overflow: "hidden",
  },
  questImage: { width: "100%", height: 180 },
  badge: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    marginLeft: 20,
    marginTop: 15,
    marginBottom: 5,
  },
  badgeText: { color: "#020617", fontWeight: "bold", fontSize: 12 },
  questTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#10b981",
    marginBottom: 10,
  },
  questDescription: {
    color: "#f8fafc",
    fontSize: 16,
    paddingHorizontal: 20,
    marginBottom: 20,
    marginTop: 10,
    lineHeight: 24,
    opacity: 0.9,
  },
  optionsContainer: {
    flexDirection: "column",
    gap: 12,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  optionButton: {
    backgroundColor: "#1e293b",
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#334155",
    alignItems: "center",
  },
  buttonText: { color: "#f8fafc", fontWeight: "bold", fontSize: 17 },
});
