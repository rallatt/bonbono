import {
  data,
  Form,
  redirect,
  useActionData,
  useLoaderData,
  useNavigation,
} from 'react-router';
import {CandyPailBuilder} from '../components/CandyPailBuilder';
import {CANDIES, PAIL_SIZES} from '../lib/candyPail';
import {
  grantTestAccess,
  hasTestAccess,
  isTestPassword,
} from '../lib/testPageAuth';
import {t} from '../i18n/index.js';

/**
 * Unlisted test page for the candy pails. Nothing links here, it isn't in the
 * sitemap, and it deliberately isn't in robots.txt either — that file is
 * public, so naming it there would announce it.
 */
const PRIVATE_HEADERS = {
  'Cache-Control': 'private, no-store',
  'X-Robots-Tag': 'noindex, nofollow',
};

/**
 * @type {Route.MetaFunction}
 */
export const meta = () => [
  {title: t('pail.meta')},
  {name: 'robots', content: 'noindex, nofollow'},
];

export const headers = () => PRIVATE_HEADERS;

/**
 * @param {Route.LoaderArgs}
 */
export async function loader({context}) {
  const allowed = hasTestAccess(context.session);
  return data(
    allowed
      ? {allowed, candies: CANDIES, sizes: PAIL_SIZES}
      : {allowed, candies: [], sizes: []},
    {headers: PRIVATE_HEADERS},
  );
}

/**
 * @param {Route.ActionArgs}
 */
export async function action({request, context}) {
  const form = await request.formData();
  if (!(await isTestPassword(String(form.get('password') ?? '').trim()))) {
    return data({error: true}, {status: 401, headers: PRIVATE_HEADERS});
  }
  grantTestAccess(context.session);
  return redirect(new URL(request.url).pathname);
}

export default function PailTestPage() {
  /** @type {LoaderReturnData} */
  const {allowed, candies, sizes} = useLoaderData();

  if (!allowed) return <PasswordForm />;
  return <CandyPailBuilder candies={candies} sizes={sizes} />;
}

function PasswordForm() {
  const result = useActionData();
  const busy = useNavigation().state !== 'idle';

  return (
    <div className="pail-gate">
      <h1>{t('pail.gate.title')}</h1>
      <p className="pail-test-note">{t('pail.test_note')}</p>
      <Form method="post">
        <label htmlFor="pail-password">{t('pail.gate.label')}</label>
        <input
          aria-describedby={result?.error ? 'pail-password-error' : undefined}
          aria-invalid={result?.error ? true : undefined}
          autoComplete="current-password"
          id="pail-password"
          name="password"
          required
          type="password"
        />
        {result?.error && (
          <p className="pail-error" id="pail-password-error" role="alert">
            {t('pail.gate.error')}
          </p>
        )}
        <button className="pail-cta" disabled={busy} type="submit">
          {t('pail.gate.submit')}
        </button>
      </Form>
    </div>
  );
}

/** @typedef {import('./+types/prod').Route} Route */
/** @typedef {ReturnType<typeof useLoaderData<typeof loader>>} LoaderReturnData */
