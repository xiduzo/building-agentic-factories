/**
 * Gives each sound its own level. The sound engine has one volume for all
 * sounds, so the level is set just before a sound plays. A sound that is
 * still ringing would change level with it. To prevent that, a quieter
 * sound is left out while a louder one rings: the reader would hardly
 * hear it anyway.
 *
 * Pure: the caller gives the time.
 */

export interface Mix {
  /** The level of the sound that rings, from zero to one. */
  readonly level: number;
  /** The time, in seconds, at which nothing rings any more. */
  readonly until: number;
}

export const SILENT: Mix = { level: 0, until: 0 };

/**
 * The mix once a sound of this level and length starts now, or undefined
 * if a louder sound still rings and this one must stay out.
 */
export const admit = (
  mix: Mix,
  level: number,
  seconds: number,
  now: number
): Mix | undefined => {
  const ringing = now < mix.until;
  if (ringing && level < mix.level) {
    return undefined;
  }
  return {
    level,
    until: ringing ? Math.max(mix.until, now + seconds) : now + seconds,
  };
};
