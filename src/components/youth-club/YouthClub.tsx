import type { CSSProperties } from 'react';
import YouthClubCta from './YouthClubCta';
import './youth-club.css';

const tilt = (deg: number) => ({ '--r': `${deg}deg` }) as CSSProperties;

export default function YouthClub() {
  return (
    <div className="yc">
      <div className="stage">
        <section className="banner" aria-labelledby="yc-title">
          <div className="float" aria-hidden="true">
            <span className="f1">⚽</span>
            <span className="f2">🏒</span>
            <span className="f3">🎵</span>
            <span className="f4">🔥</span>
          </div>

          <div className="story" aria-hidden="true">
            <div className="bar"><i /></div>
            <div className="bar"><i /></div>
            <div className="bar"><i /></div>
          </div>

          <div className="inner">
            <div className="profile">
              <div className="who">
                <span className="avatar" aria-hidden="true">BH</span>
                <div>
                  <b>Bishops Hull Hub</b>
                  <small>Local youth hangout</small>
                </div>
              </div>
              <div className="pills">
                <span className="pill"><span className="dot" aria-hidden="true" />Monthly • 3rd Sat</span>
                <span className="pill ink"><span aria-hidden="true">🔥</span>4 Years Running</span>
              </div>
            </div>

            <div className="bento">
              <div className="left">
                <div>
                  <h1 id="yc-title">Youth Club <span className="tag">at the Hub</span></h1>
                  <div className="stickers">
                    <span className="sticker" style={tilt(-2)}><span aria-hidden="true">🎓</span>Years 6–10</span>
                    <span className="sticker blue" style={tilt(2)}><span aria-hidden="true">💷</span>Just £1 entry</span>
                    <span className="sticker pink" style={tilt(-1)}>
                      <span aria-hidden="true">⚽</span>Foosball &amp; air hockey<span aria-hidden="true">🏒</span>
                    </span>
                    <span className="sticker ink" style={tilt(1)}><span aria-hidden="true">🎵</span>Music &amp; hangout</span>
                  </div>
                </div>

                <div className="caption">
                  <span className="vibe">What’s the vibe?</span>
                  <p>
                    For the past <strong>4 years</strong>, our monthly Youth Club at the Hub has been a great spot for
                    local young people in <strong className="w">Years 6 to 10</strong> to hang out with friends, listen
                    to music, and play games like foosball and air hockey—all for <strong>just £1 entry!</strong> ⚽🏒
                  </p>
                  <p>
                    If you have a young person in Years 6–10 who hasn’t been along yet, come and check it out while
                    it’s running and see what it’s all about!
                  </p>
                </div>
              </div>

              <div className="right">
                <div className="help">
                  <div className="tag">
                    <span className="ico" aria-hidden="true">⚠️</span>
                    <span>Volunteers needed</span>
                  </div>
                  <div className="body">
                    <h2>We need your help!</h2>
                    <p>
                      To keep it running we also need your help. If you’re free on the{' '}
                      <strong>3rd Saturday of the month</strong> and could team up with our organiser to keep it going
                      for local kids, we’d love to hear from you.
                    </p>
                  </div>
                </div>

                <YouthClubCta />
              </div>
            </div>

            <div className="foot">
              <p>
                Please share with local parents, friends, and neighbours so we don’t lose a much-loved space for our
                young people! 🙏💙
              </p>
              <span className="brand">Bishops Hull Hub</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
