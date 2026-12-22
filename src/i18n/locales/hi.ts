// Hindi

import { Locale } from "../locale";
export class hi implements Locale {
  use24HourTimeFormatByDefault() {
    return false;
  }

  anErrorOccuredWhenGeneratingTheExpressionD() {
    return "विवरण बनाते समय त्रुटि हुई। cron एक्सप्रेशन का सिंटैक्स जाँचें।";
  }
  everyMinute() {
    return "हर मिनट";
  }
  everyHour() {
    return "हर घंटे";
  }
  // Hindi puts "at" after the time, but nothing can follow the time here, so it reads "time: 09:00 AM"
  atSpace() {
    return "समय: ";
  }
  everyMinuteBetweenX0AndX1() {
    return "%s और %s के बीच हर मिनट";
  }
  at() {
    return "समय:";
  }
  spaceAnd() {
    return " और";
  }
  everySecond() {
    return "हर सेकंड";
  }
  everyX0Seconds() {
    return "हर %s सेकंड में";
  }
  secondsX0ThroughX1PastTheMinute() {
    return "हर मिनट के %s से %s सेकंड तक";
  }
  atX0SecondsPastTheMinute() {
    return "हर मिनट के %s सेकंड पर";
  }
  everyX0Minutes() {
    return "हर %s मिनट में";
  }
  minutesX0ThroughX1PastTheHour() {
    return "हर घंटे के %s से %s मिनट तक";
  }
  atX0MinutesPastTheHour() {
    return "हर घंटे के %s मिनट पर";
  }
  everyX0Hours() {
    return "हर %s घंटे में";
  }
  betweenX0AndX1() {
    return "%s और %s के बीच";
  }
  atX0() {
    return "%s पर";
  }
  commaEveryDay() {
    return ", हर दिन";
  }
  commaEveryX0DaysOfTheWeek() {
    return ", सप्ताह में हर %s दिन पर";
  }
  commaX0ThroughX1() {
    return ", %s से %s तक";
  }
  commaAndX0ThroughX1() {
    return ", और %s से %s तक";
  }
  // Day ranges in a list, as in "1 से 5 और 10 से 15 तारीख को"
  commaDayX0ThroughDayX1() {
    return ", %s से %s";
  }
  first() {
    return "पहले";
  }
  second() {
    return "दूसरे";
  }
  third() {
    return "तीसरे";
  }
  fourth() {
    return "चौथे";
  }
  fifth() {
    return "पाँचवें";
  }
  commaOnThe() {
    return ", महीने के ";
  }
  spaceX0OfTheMonth() {
    return " %s को";
  }
  // Always followed by "तारीख" (date), as in "20 से आखिरी तारीख तक"
  lastDay() {
    return "आखिरी";
  }
  commaOnTheLastX0OfTheMonth() {
    return ", महीने के आखिरी %s को";
  }
  commaOnlyOnX0() {
    return ", केवल %s को";
  }
  commaAndOnX0() {
    return ", और %s को";
  }
  commaEveryX0Months() {
    return ", हर %s महीने में";
  }
  commaOnlyInX0() {
    return ", केवल %s में";
  }
  commaOnTheLastDayOfTheMonth() {
    return ", महीने के आखिरी दिन";
  }
  commaOnTheLastWeekdayOfTheMonth() {
    return ", महीने के आखिरी कार्यदिवस पर";
  }
  commaDaysBeforeTheLastDayOfTheMonth() {
    return ", महीने के आखिरी दिन से %s दिन पहले";
  }
  commaOnTheWeekdayNearestX0DaysBeforeTheLastDayOfTheMonth() {
    return ", महीने के आखिरी दिन से %s दिन पहले के निकटतम कार्यदिवस पर";
  }
  // These two carry their own "of", as it changes with the gender of the next word: के कार्यदिवस, की तारीख
  firstWeekday() {
    return "के पहले कार्यदिवस";
  }
  weekdayNearestDayX0() {
    return "की %s तारीख के निकटतम कार्यदिवस";
  }
  commaOnTheX0OfTheMonth() {
    return ", महीने %s पर";
  }
  // %1$s is the number of days, %2$s is the weekday it is counted from
  commaDaysBeforeTheX0OfTheMonth() {
    return ", महीने %2$s से %1$s दिन पहले";
  }
  commaDaysAfterTheX0OfTheMonth() {
    return ", महीने %2$s से %1$s दिन बाद";
  }
  commaEveryX0Days() {
    return ", महीने में हर %s दिन पर";
  }
  commaBetweenDayX0AndX1OfTheMonth() {
    return ", महीने की %s से %s तारीख तक";
  }
  commaOnDayX0OfTheMonth() {
    return ", महीने की %s तारीख को";
  }
  commaEveryX0Years() {
    return ", हर %s साल में";
  }
  commaStartingX0() {
    return ", शुरुआत %s";
  }
  daysOfTheWeek() {
    return ["रविवार", "सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"];
  }
  monthsOfTheYear() {
    return ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"];
  }
  atReboot() {
    return "सिस्टम शुरू होने पर एक बार";
  }
  onTheHour() {
    return "घंटे की शुरुआत में";
  }
}
