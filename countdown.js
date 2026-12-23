(function () {
  'use strict';

  function localDate(year, month, day, time) {
    const parts = (time || '00:00').split(':').map(Number);
    const result = new Date(year, month - 1, day, parts[0] || 0, parts[1] || 0, 0, 0);
    return Number.isNaN(result.getTime()) ? null : result;
  }

  function parseDateOnly(value) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || '');
    if (!match) return null;
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const date = localDate(year, month, day);
    return date && date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
      ? { year, month, day }
      : null;
  }

  function isLeapYear(year) {
    return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  }

  function nextBirthday(birthday, now) {
    const birth = parseDateOnly(birthday);
    if (!birth) return null;
    let year = now.getFullYear();
    let day = birth.month === 2 && birth.day === 29 && !isLeapYear(year) ? 28 : birth.day;
    let target = localDate(year, birth.month, day);
    if (target <= now) {
      year += 1;
      day = birth.month === 2 && birth.day === 29 && !isLeapYear(year) ? 28 : birth.day;
      target = localDate(year, birth.month, day);
    }
    return { target, age: year - birth.year };
  }

  function formatDuration(milliseconds) {
    const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${days} : ${String(hours).padStart(2, '0')} : ${String(minutes).padStart(2, '0')} : ${String(seconds).padStart(2, '0')}`;
  }

  function factAge(item) {
    if (item.age) return item.age;
    const { born, date } = item;
    return Number(date.slice(0, 4)) - Number(born.slice(0, 4)) - (date.slice(5) < born.slice(5) ? 1 : 0);
  }

  // One fact per calendar day, so every tab shows the same one. Every third day it is someone younger.
  // Each refresh skips ahead one day, for good, so skipped facts do not come straight back.
  function dailyInspiration(inspirations, age, now, skips = 0) {
    const sameAge = inspirations.filter((item) => factAge(item) === age);
    // By name, because the list is grouped by age and this mixes the ages.
    const younger = inspirations.filter((item) => factAge(item) < age).sort((a, b) => a.name.localeCompare(b.name));
    const day = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000 + skips;
    const turn = Math.floor(day / 3);
    const showYounger = younger.length && (day % 3 === 2 || !sameAge.length);
    const item = showYounger
      ? younger[turn % younger.length]
      : sameAge[(turn * 2 + (day % 3)) % sameAge.length];
    return item ? { ...item, text: `At ${factAge(item)}, ${item.name} ${item.text}` } : null;
  }

  function countdownRows(data, now, inspirations) {
    const byId = new Map(data.milestones.map((milestone) => [milestone.id, milestone]));
    return data.order.flatMap((id) => {
      if (id === 'birthday') {
        const birthday = data.birthdayEnabled && nextBirthday(data.birthday, now);
        return birthday
          ? [{
            value: formatDuration(birthday.target - now),
            title: '',
            support: `Until I turn ${birthday.age} years old`,
            inspiration: data.showInspiration ? dailyInspiration(inspirations, birthday.age - 1, now, data.inspirationSkips) : null
          }]
          : [];
      }
      const milestone = byId.get(id);
      const date = milestone && parseDateOnly(milestone.date);
      // Arrived milestones stay visible until the end of their day.
      if (!date || localDate(date.year, date.month, date.day + 1) <= now) return [];
      const target = localDate(date.year, date.month, date.day, milestone.time);
      return [{
        value: target > now ? formatDuration(target - now) : 'This milestone has arrived.',
        title: milestone.title,
        support: milestone.subtitle
      }];
    });
  }

  window.CountdownLogic = {
    parseDateOnly,
    nextBirthday,
    factAge,
    countdownRows
  };
}());
