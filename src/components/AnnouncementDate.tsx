const dateFormat = new Intl.DateTimeFormat('tr-TR', {
  dateStyle: 'long',
  timeZone: 'UTC',
});

export default function AnnouncementDate({ date }: { date?: string }) {
  if (!date) {
    return <span>Tarih eklenecek</span>;
  }

  return <time dateTime={date}>{dateFormat.format(new Date(date))}</time>;
}
