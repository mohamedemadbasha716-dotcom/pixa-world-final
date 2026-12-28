import {redirect} from 'next/navigation';

/*
  There is no journey entry screen any more.

  This page used to ask the account a question ("is this the owner, a member, or a stranger?") and
  draw one of four screens from the answer: a spinner, a sign-in card, a link to the journey, or an
  error panel. The owner asked three times for nothing to stand between him and the lessons, and the
  one time that question failed to answer it drew the error panel in front of the grade map.

  The answer is not needed: the grade map opens itself, and it knows which grades this build really
  has. So the page is a redirect and nothing else. It stays because links to it exist - the books
  shelf, the login hand-off, and the redirects from the old lesson URLs - and a dead link is worse
  than a hop.
*/
export default function EnglishEntry() {
  redirect('/english-grades');
}
