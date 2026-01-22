import type {NextRequest} from 'next/server'
import {NextResponse} from 'next/server'
import {getLogger} from '@/lib/logger'
import type {SessionWithProfile} from '@/models/users'
import {Role} from '@/generated/prisma/enums'

const uuidV4Regex = new RegExp(/[0-9A-F]{8}-[0-9A-F]{4}-4[0-9A-F]{3}-[89AB][0-9A-F]{3}-[0-9A-F]{12}/gi)

const publicRoutes = new Set<string>(['/', '/login', '/register'])

const protectedRoutes = new Set<string>([
  '/calendar',
  '/dashboard',
  '/characters',
  '/characters/:param',
  '/characters/example',
  '/classes',
  '/classes/:param',
  '/classes/example',
])

const adminRoutes = new Set<string>([
  '/accounts',
  '/features',
  '/races',
  '/skills',
  '/spells',
  '/classes',
  '/classes/:param',
  '/classes/example',
  '/feature-choices',
  '/feature-choices/:param',
  '/feature-choices/example',
])

const publicRedirects: Record<string, string> = {
  '/login': '/dashboard',
  '/register': '/dashboard',
}

const unauthorisedRedirect: string = '/dashboard'

export async function redirectProxy(
  request: NextRequest,
  response: NextResponse,
  session: SessionWithProfile | null,
): Promise<NextResponse> {
  const parameterizedRoute = request.nextUrl.pathname.replaceAll(uuidV4Regex, ':param')
  const logger = await getLogger()

  if (publicRedirects[parameterizedRoute] && session) {
    return NextResponse.redirect(new URL(publicRedirects[parameterizedRoute], request.url))
  }

  if (publicRoutes.has(parameterizedRoute)) {
    return response
  }

  if (adminRoutes.has(parameterizedRoute) && session) {
    if (session.user.role === Role.Admin) {
      return response
    }
    else {
      return NextResponse.redirect(new URL(unauthorisedRedirect, request.url))
    }
  }

  if (protectedRoutes.has(parameterizedRoute) && session) {
    return response
  }

  if (protectedRoutes.has(parameterizedRoute) && !session) {
    logger.warn(`Someone tried to access ${request.nextUrl.pathname} while unauthenticated.`)
    return NextResponse.redirect(new URL('/login', request.url))
  }

  // API Routes must perform their own authentication since these can be called from external applications.
  if (parameterizedRoute.startsWith('/api')) {
    return response
  }

  logger.warn(`Granting access to ${request.nextUrl.pathname} because its access level hasn't been configured.`)

  return response
}
