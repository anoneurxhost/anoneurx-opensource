import React, { Suspense, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import SiteRouter from './lib/SiteRouter';
import { signInUrl } from './lib/authHandoff';
import PageLoader from './components/PageLoader';
import CookieConsent from './components/cookies/CookieConsent';
import { AuthProvider } from './contexts/AuthContext';
import { NavigationProvider } from './contexts/NavigationContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { UserProvider } from './contexts/UserContext';
import PublicLayout from './layouts/PublicLayout';

const Sponsors = React.lazy(() => import('./pages/marketing/Sponsors'));
const Community = React.lazy(() => import('./pages/community/Community'));
const CommunityEvents = React.lazy(() => import('./pages/community/Events'));
const UpcomingEvents = React.lazy(() => import('./pages/community/UpcomingEvents'));
const EventDetails = React.lazy(() => import('./pages/community/EventDetails'));
const EventRegister = React.lazy(() => import('./pages/community/EventRegister'));
const PastEvents = React.lazy(() => import('./pages/community/PastEvents'));
const PastEventDetails = React.lazy(() => import('./pages/community/PastEventDetails'));
const HostEvent = React.lazy(() => import('./pages/community/HostEvent'));
const OpenSourceLayout = React.lazy(() => import('./pages/opensource/OpenSourceLayout'));
const OpenSourceHome = React.lazy(() => import('./pages/opensource/OpenSourceHome'));
const OSAbout = React.lazy(() => import('./pages/opensource/OSAbout'));
const OSProjects = React.lazy(() => import('./pages/opensource/OSProjects'));
const OSOrganizations = React.lazy(() => import('./pages/opensource/OSOrganizations'));
const OSLibraries = React.lazy(() => import('./pages/opensource/OSLibraries'));
const OSPackages = React.lazy(() => import('./pages/opensource/OSPackages'));
const OSTemplates = React.lazy(() => import('./pages/opensource/OSTemplates'));
const OSVSCodeExtensions = React.lazy(() => import('./pages/opensource/OSVSCodeExtensions'));
const OSShowcase = React.lazy(() => import('./pages/opensource/OSShowcase'));
const OSReleases = React.lazy(() => import('./pages/opensource/OSReleases'));
const OSRoadmaps = React.lazy(() => import('./pages/opensource/OSRoadmaps'));
const OSDiscussions = React.lazy(() => import('./pages/opensource/OSDiscussions'));
const OSRepos = React.lazy(() => import('./pages/opensource/OSRepos'));
const OSProjectDetail = React.lazy(() => import('./pages/opensource/OSProjectDetail'));
const OSRepoDetail = React.lazy(() => import('./pages/opensource/OSRepoDetail'));
const OSSearch = React.lazy(() => import('./pages/opensource/OSSearch'));
const ProjectSubPage = React.lazy(() => import('./pages/opensource/ProjectSubPage'));
const OSContact = React.lazy(() => import('./pages/opensource/OSContact'));
const OSSponsorshipInquiry = React.lazy(() => import('./pages/opensource/OSSponsorshipInquiry'));
const ContributorsPage = React.lazy(() => import('./pages/contributions/Contributors'));
const RewardsPage = React.lazy(() => import('./pages/contributions/Rewards'));
const HowToContribute = React.lazy(() => import('./pages/contributions/HowToContribute'));
const ReviewProgress = React.lazy(() => import('./pages/contributions/ReviewProgress'));
const ArchitecturePage = React.lazy(() => import('./pages/contributions/Architecture'));
const SecurityPolicyPage = React.lazy(() => import('./pages/contributions/SecurityPolicy'));
const CodeOfConductPage = React.lazy(() => import('./pages/contributions/CodeOfConduct'));
const OSContribute = React.lazy(() => import('./pages/opensource/OSContribute'));
const OSContributeApply = React.lazy(() => import('./pages/opensource/OSContributeApply'));
const ModuleSupportPage = React.lazy(() => import('./pages/common/ModuleSupportPage'));
const NotFound = React.lazy(() => import('./pages/other/NotFound'));

/** /auth, /login and /signup -> auth.anoneurx.com, and back to this site afterwards */
const ToAuth = ({ mode }: { mode?: string }) => {
  const { search } = useLocation();
  useEffect(() => {
    const params = new URLSearchParams(search);
    window.location.replace(signInUrl(mode ?? params.get('mode'), params.get('redirect')));
  }, [mode, search]);
  return <PageLoader />;
};

/** Routes use app paths, which src/lib/site.ts maps to this site's addresses. */
function App() {
  return (
    <SiteRouter>
      <AuthProvider>
        <NavigationProvider>
          <UserProvider>
            <NotificationProvider>
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/" element={<PublicLayout />}>
                    <Route path="opensource" element={<OpenSourceLayout />}>
                      <Route index element={<OpenSourceHome />} />
                      <Route path="about" element={<OSAbout />} />
                      <Route path="projects" element={<OSProjects />} />
                      <Route path="organizations" element={<OSOrganizations />} />
                      <Route path="libraries" element={<OSLibraries />} />
                      <Route path="packages" element={<OSPackages />} />
                      <Route path="templates" element={<OSTemplates />} />
                      <Route path="vscode-extensions" element={<OSVSCodeExtensions />} />
                      <Route path="showcase" element={<OSShowcase />} />
                      <Route path="releases" element={<OSReleases />} />
                      <Route path="roadmaps" element={<OSRoadmaps />} />
                      <Route path="discussions" element={<OSDiscussions />} />
                      <Route path="repos" element={<OSRepos />} />
                      <Route path="search" element={<OSSearch />} />
                      <Route path=":id" element={<OSProjectDetail />} />
                      <Route path=":id/:subPage" element={<ProjectSubPage />} />
                      <Route path="repos/:id" element={<OSRepoDetail />} />
                      <Route path="sponsors" element={<Sponsors />} />
                      <Route path="sponcers" element={<Navigate to="/opensource/sponsors" replace />} />
                      <Route path="community" element={<Community />} />
                      <Route path="events" element={<CommunityEvents />} />
                      <Route path="events/upcoming" element={<UpcomingEvents />} />
                      <Route path="events/:eventId" element={<EventDetails />} />
                      <Route path="events/:eventId/register" element={<EventRegister />} />
                      <Route path="events/past" element={<PastEvents />} />
                      <Route path="events/past/:eventId" element={<PastEventDetails />} />
                      <Route path="events/host" element={<HostEvent />} />
                      <Route path="contributors" element={<ContributorsPage />} />
                      <Route path="contributers" element={<Navigate to="/opensource/contributors" replace />} />
                      <Route path="contribute" element={<OSContribute />} />
                      <Route path="contribute/apply" element={<OSContributeApply />} />
                      <Route path="contact" element={<OSContact />} />
                      <Route path="partnership-inquiry" element={<OSSponsorshipInquiry />} />
                      <Route path="support" element={<ModuleSupportPage configKey="opensource-support" />} />
                      <Route path="contributions" element={<Navigate to="/opensource/contribute" replace />} />
                      <Route path="contributions/how-to-contribute" element={<HowToContribute />} />
                      <Route path="contributions/review-progress" element={<ReviewProgress />} />
                      <Route path="contributions/architecture" element={<ArchitecturePage />} />
                      <Route path="contributions/security" element={<SecurityPolicyPage />} />
                      <Route path="contributions/code-of-conduct" element={<CodeOfConductPage />} />
                      <Route path="contributions/rewards" element={<RewardsPage />} />
                      <Route path="contributions/contributors" element={<Navigate to="/opensource/contributors" replace />} />
                    </Route>
                    <Route path="auth" element={<ToAuth />} />
                    <Route path="login" element={<ToAuth mode="login" />} />
                    <Route path="signup" element={<ToAuth mode="signup" />} />
                  </Route>
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
              <CookieConsent />
            </NotificationProvider>
          </UserProvider>
        </NavigationProvider>
      </AuthProvider>
    </SiteRouter>
  );
}

export default App;
