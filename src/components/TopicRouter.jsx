import { TOPICS } from '../topics/topicsConfig';

// ── Beginner Topics ────────────────────────────────────────────────────────────
import WhatIsReactTopic from '../topics/WhatIsReactTopic';
import JSXTopic from '../topics/JSXTopic';
import ComponentsTopic from '../topics/ComponentsTopic';
import FunctionalVsClassTopic from '../topics/FunctionalVsClassTopic';
import VirtualDomTopic from '../topics/VirtualDomTopic';
import StateTopic from '../topics/StateTopic';
import PropsTopic from '../topics/PropsTopic';
import KeysTopic from '../topics/KeysTopic';
import SpaTopic from '../topics/SpaTopic';
import CraVsViteTopic from '../topics/CraVsViteTopic';
import HooksIntroTopic from '../topics/HooksIntroTopic';
import UseStateTopic from '../topics/UseStateTopic';
import UseEffectTopic from '../topics/UseEffectTopic';
import LiftingStateTopic from '../topics/LiftingStateTopic';
import EventsTopic from '../topics/EventsTopic';
import ConditionalRenderingTopic from '../topics/ConditionalRenderingTopic';
import ListsTopic from '../topics/ListsTopic';
import FragmentTopic from '../topics/FragmentTopic';
import ControlledInputsTopic from '../topics/ControlledInputsTopic';
import CssStylesTopic from '../topics/CssStylesTopic';

// ── Intermediate Topics ────────────────────────────────────────────────────────
import RulesOfHooksTopic from '../topics/RulesOfHooksTopic';
import CustomHooksTopic from '../topics/CustomHooksTopic';
import ContextAPITopic from '../topics/ContextAPITopic';
import UseMemoCallbackTopic from '../topics/UseMemoCallbackTopic';
import UseRefTopic from '../topics/UseRefTopic';
import UseReducerTopic from '../topics/UseReducerTopic';
import PropDrillingTopic from '../topics/PropDrillingTopic';
import FormsTopic from '../topics/FormsTopic';
import DisplayNameTopic from '../topics/DisplayNameTopic';
import LifecycleTopic from '../topics/LifecycleTopic';
import APICallsTopic from '../topics/APICallsTopic';
import ReactMemoTopic from '../topics/ReactMemoTopic';
import HocTopic from '../topics/HocTopic';
import RenderPropsTopic from '../topics/RenderPropsTopic';
import ShadowVsVirtualDomTopic from '../topics/ShadowVsVirtualDomTopic';
import ReactRouterTopic from '../topics/ReactRouterTopic';
import LazyLoadingTopic from '../topics/LazyLoadingTopic';
import SuspenseTopic from '../topics/SuspenseTopic';
import DebuggingTopic from '../topics/DebuggingTopic';
import UseLayoutEffectTopic from '../topics/UseLayoutEffectTopic';

// ── Experienced Topics ─────────────────────────────────────────────────────────
import ReconciliationTopic from '../topics/ReconciliationTopic';
import ReactFiberTopic from '../topics/ReactFiberTopic';
import PerformanceTopic from '../topics/PerformanceTopic';
import StateManagementTopic from '../topics/StateManagementTopic';
import ErrorBoundariesTopic from '../topics/ErrorBoundariesTopic';
import SsrSsgTopic from '../topics/SsrSsgTopic';
import HydrationTopic from '../topics/HydrationTopic';
import RaceConditionsTopic from '../topics/RaceConditionsTopic';
import PortalsTopic from '../topics/PortalsTopic';
import ConcurrentModeTopic from '../topics/ConcurrentModeTopic';
import UseTransitionTopic from '../topics/UseTransitionTopic';
import UseDeferredValueTopic from '../topics/UseDeferredValueTopic';
import TestingTopic from '../topics/TestingTopic';
import FolderStructureTopic from '../topics/FolderStructureTopic';
import DiffingTopic from '../topics/DiffingTopic';
import CompositionTopic from '../topics/CompositionTopic';
import AuthTopic from '../topics/AuthTopic';
import MicrofrontendsTopic from '../topics/MicrofrontendsTopic';
import SideEffectsTopic from '../topics/SideEffectsTopic';
import HooksInternalsTopic from '../topics/HooksInternalsTopic';

// ── Topic ID → Component map ───────────────────────────────────────────────────
const TOPIC_COMPONENTS = {
  // Beginner
  'what-is-react':          WhatIsReactTopic,
  'jsx':                    JSXTopic,
  'components':             ComponentsTopic,
  'functional-vs-class':    FunctionalVsClassTopic,
  'virtual-dom':            VirtualDomTopic,
  'state':                  StateTopic,
  'props':                  PropsTopic,
  'keys':                   KeysTopic,
  'spa':                    SpaTopic,
  'cra-vs-vite':            CraVsViteTopic,
  'hooks-intro':            HooksIntroTopic,
  'use-state':              UseStateTopic,
  'use-effect':             UseEffectTopic,
  'lifting-state':          LiftingStateTopic,
  'events':                 EventsTopic,
  'conditional-rendering':  ConditionalRenderingTopic,
  'lists':                  ListsTopic,
  'fragment':               FragmentTopic,
  'controlled-inputs':      ControlledInputsTopic,
  'css-styles':             CssStylesTopic,

  // Intermediate
  'rules-of-hooks':         RulesOfHooksTopic,
  'custom-hooks':           CustomHooksTopic,
  'context-api':            ContextAPITopic,
  'use-memo-callback':      UseMemoCallbackTopic,
  'use-ref':                UseRefTopic,
  'use-reducer':            UseReducerTopic,
  'prop-drilling':          PropDrillingTopic,
  'forms':                  FormsTopic,
  'display-name':           DisplayNameTopic,
  'lifecycle':              LifecycleTopic,
  'api-calls':              APICallsTopic,
  'react-memo':             ReactMemoTopic,
  'hoc':                    HocTopic,
  'render-props':           RenderPropsTopic,
  'shadow-vs-virtual-dom':  ShadowVsVirtualDomTopic,
  'react-router':           ReactRouterTopic,
  'lazy-loading':           LazyLoadingTopic,
  'suspense':               SuspenseTopic,
  'debugging':              DebuggingTopic,
  'use-layout-effect':      UseLayoutEffectTopic,

  // Experienced
  'reconciliation':         ReconciliationTopic,
  'react-fiber':            ReactFiberTopic,
  'performance':            PerformanceTopic,
  'state-management':       StateManagementTopic,
  'error-boundaries':       ErrorBoundariesTopic,
  'ssr-ssg':                SsrSsgTopic,
  'hydration':              HydrationTopic,
  'race-conditions':        RaceConditionsTopic,
  'portals':                PortalsTopic,
  'concurrent-mode':        ConcurrentModeTopic,
  'use-transition':         UseTransitionTopic,
  'use-deferred-value':     UseDeferredValueTopic,
  'testing':                TestingTopic,
  'folder-structure':       FolderStructureTopic,
  'diffing':                DiffingTopic,
  'composition':            CompositionTopic,
  'auth':                   AuthTopic,
  'micro-frontends':        MicrofrontendsTopic,
  'side-effects':           SideEffectsTopic,
  'hooks-internals':        HooksInternalsTopic,
};

export default function TopicRouter({ topicId, onTopicSelect }) {
  const Component = TOPIC_COMPONENTS[topicId];

  if (!Component) {
    const topic = TOPICS.find(t => t.id === topicId);
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100%',
          gap: 16,
          color: 'var(--text-muted)',
        }}
      >
        <div style={{ fontSize: 48 }}>{topic?.icon ?? '🚧'}</div>
        <div style={{ fontSize: 18, fontWeight: 600, color: 'var(--text-secondary)' }}>
          Coming Soon
        </div>
        <div style={{ fontSize: 13, textAlign: 'center', maxWidth: 300 }}>
          <strong style={{ color: 'var(--text-primary)' }}>{topic?.title}</strong> hasn't
          been added yet. Topics are built one by one as you request them.
        </div>
      </div>
    );
  }

  return <Component onTopicSelect={onTopicSelect} />;
}
